import { EventEmitter } from "../core/EventEmitter.js";
import { ExamModel } from "../models/ExamModel.js";
import { EXAM } from "../data/syllabus.js";

const DEFAULT_COUNT = 10;

export class AppViewModel extends EventEmitter {
  #bank;
  #history;
  #screen = "home";
  #exam = null;
  #resultReturn = "home";
  #confirmingFinish = false;
  #notice = null;
  #config = { subjectId: "", topicIds: [], count: DEFAULT_COUNT, timed: true, mode: "simulated" };

  constructor(bank, history) {
    super();
    this.#bank = bank;
    this.#history = history;
  }

  init() {
    this.#restoreActive();
    this.#emit();
  }

  get state() {
    return {
      screen: this.#screen,
      resultReturn: this.#resultReturn,
      exam: this.#exam,
      confirmingFinish: this.#confirmingFinish,
      notice: this.#notice,
      config: this.configView,
      history: this.#history.list(),
      learningInsights: this.#history.learningInsights(),
      active: this.#activeSummary(),
      fullExam: EXAM,
      subjects: this.#bank.subjects,
    };
  }

  get configView() {
    const { subjectId, topicIds, count, timed, mode } = this.#config;
    const available = this.#bank.count({ subjectId: subjectId || null, topicIds });
    const effective = Math.min(Math.max(count, 1), Math.max(available, 1));
    return {
      subjectId,
      topicIds,
      timed,
      mode,
      count: effective,
      available,
      topics: subjectId ? this.#bank.topicsOf(subjectId) : [],
      durationMinutes: this.#durationFor(effective),
    };
  }

  // ---- Navegação ----
  goHome() {
    this.#go("home");
  }

  openConfig() {
    this.#go("config");
  }

  openHistory() {
    this.#go("history");
  }

  openResult(id) {
    const entry = this.#history.get(id);
    if (!entry) return;
    this.#exam = new ExamModel(entry);
    this.#resultReturn = "history";
    this.#go("result");
  }

  backFromResult() {
    this.#exam = null;
    this.#go(this.#resultReturn);
  }

  startReview() {
    if (!this.#exam?.isFinished) return;
    this.#exam.goTo(0);
    this.#go("exam");
  }

  backToResult() {
    this.#go("result");
  }

  // ---- Configuração do simulado personalizado ----
  setSubject(subjectId) {
    this.#config = { ...this.#config, subjectId, topicIds: [] };
    this.#syncCount();
    this.#emit();
  }

  toggleTopic(topicId) {
    const topicIds = this.#config.topicIds.includes(topicId)
      ? this.#config.topicIds.filter((id) => id !== topicId)
      : [...this.#config.topicIds, topicId];
    this.#config = { ...this.#config, topicIds };
    this.#syncCount();
    this.#emit();
  }

  setCount(value) {
    const parsed = Number.parseInt(value, 10);
    this.#config = { ...this.#config, count: Number.isNaN(parsed) ? 1 : parsed };
    this.#emit();
  }

  setTimed(timed) {
    this.#config = { ...this.#config, timed };
    this.#emit();
  }

  setMode(mode) {
    if (mode !== "training" && mode !== "simulated") return;
    this.#config = { ...this.#config, mode };
    this.#emit();
  }

  // ---- Início de simulados ----
  startFullExam() {
    this.#begin({
      title: "Simulado completo",
      mode: "full",
      questions: this.#bank.pickFullExam(),
      durationMinutes: EXAM.durationMinutes,
    });
  }

  startCustomExam() {
    const { subjectId, topicIds, count, timed, mode, available, durationMinutes } = this.configView;
    if (!available) {
      this.#notice = "Não há questões para os filtros selecionados.";
      this.#emit();
      return;
    }
    const subject = this.#bank.getSubject(subjectId);
    const questions = this.#bank.pick({ subjectId: subjectId || null, topicIds, count });
    const baseTitle = this.#customTitle(subject, topicIds);
    const title = mode === "training"
      ? (subject ? `Treino: ${baseTitle}` : "Treino: todas as disciplinas")
      : baseTitle;
    this.#begin({
      title,
      mode: mode === "training" ? "training" : "custom",
      questions,
      durationMinutes: mode === "training" || !timed ? null : durationMinutes,
    });
  }

  resumeActive() {
    const data = this.#history.loadActive();
    if (!data) return;
    this.#exam = new ExamModel(data);
    this.#go("exam");
  }

  discardActive() {
    this.#history.clearActive();
    this.#emit();
  }

  // ---- Comandos da prova ----
  selectOption(option) {
    const exam = this.#exam;
    if (!exam || exam.isFinished) return;
    exam.answer(exam.current, option);
    this.#persist();
    this.#emit();
  }

  goTo(index) {
    this.#exam?.goTo(index);
    this.#emit();
  }

  next() {
    if (this.#exam) this.goTo(this.#exam.current + 1);
  }

  prev() {
    if (this.#exam) this.goTo(this.#exam.current - 1);
  }

  toggleFlag() {
    const exam = this.#exam;
    if (!exam || exam.isFinished) return;
    exam.toggleFlag(exam.current);
    this.#persist();
    this.#emit();
  }

  requestFinish() {
    this.#confirmingFinish = true;
    this.#emit();
  }

  cancelFinish() {
    this.#confirmingFinish = false;
    this.#emit();
  }

  confirmFinish() {
    this.#finishExam();
  }

  // Chamado pela View a cada segundo; só emite "tick" para não redesenhar a tela inteira.
  tick(now = Date.now()) {
    const exam = this.#exam;
    if (this.#screen !== "exam" || !exam || exam.isFinished || !exam.isTimed) return;
    if (exam.isExpired(now)) {
      this.#notice = "O tempo acabou. O simulado foi finalizado automaticamente.";
      this.#finishExam(now);
      return;
    }
    this.emit("tick", exam.remainingMs(now));
  }

  // ---- Histórico ----
  deleteEntry(id) {
    this.#history.remove(id);
    this.#emit();
  }

  clearHistory() {
    this.#history.clear();
    this.#emit();
  }

  dismissNotice() {
    this.#notice = null;
    this.#emit();
  }

  // ---- Internos ----
  #begin({ title, mode, questions, durationMinutes }) {
    this.#exam = ExamModel.create({ id: Date.now().toString(36), title, mode, questions, durationMinutes });
    this.#confirmingFinish = false;
    this.#notice = null;
    this.#persist();
    this.#go("exam");
  }

  #finishExam(now = Date.now()) {
    const exam = this.#exam;
    if (!exam) return;
    exam.finish(now);
    this.#history.add(exam.data, exam.result());
    this.#history.clearActive();
    this.#confirmingFinish = false;
    this.#resultReturn = "home";
    this.#go("result");
  }

  #restoreActive() {
    const data = this.#history.loadActive();
    if (!data) return;
    const exam = new ExamModel(data);
    if (exam.isFinished) {
      this.#history.clearActive();
    } else if (exam.isExpired()) {
      this.#exam = exam;
      this.#notice = "O tempo do simulado em andamento acabou e ele foi finalizado.";
      this.#finishExam();
      this.#history.clearActive();
    }
  }

  #activeSummary() {
    const data = this.#history.loadActive();
    if (!data || this.#screen === "exam") return null;
    const exam = new ExamModel(data);
    return { title: exam.title, answered: exam.answeredCount, total: exam.questions.length, remainingMs: exam.remainingMs() };
  }

  #persist() {
    if (this.#exam && !this.#exam.isFinished) this.#history.saveActive(this.#exam.data);
  }

  #syncCount() {
    const { available } = this.configView;
    this.#config = { ...this.#config, count: Math.min(DEFAULT_COUNT, Math.max(available, 1)) };
  }

  #durationFor(count) {
    return Math.max(1, Math.ceil((count * EXAM.durationMinutes) / EXAM.totalQuestions));
  }

  #customTitle(subject, topicIds) {
    if (!subject) return "Simulado personalizado: todas as disciplinas";
    if (topicIds.length === 1) {
      return `${subject.name}: ${subject.topics.find((t) => t.id === topicIds[0]).name}`;
    }
    return topicIds.length ? `${subject.name} (${topicIds.length} conteúdos)` : subject.name;
  }

  #go(screen) {
    this.#screen = screen;
    this.#emit();
  }

  #emit() {
    this.emit("change", this.state);
  }
}
