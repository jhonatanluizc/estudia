import { test } from "node:test";
import assert from "node:assert/strict";
import { SUBJECTS, EXAM } from "../src/data/syllabus.js";
import { QUESTIONS } from "../src/data/questions.js";
import { QuestionBankModel } from "../src/models/QuestionBankModel.js";
import { ExamModel } from "../src/models/ExamModel.js";
import { HistoryModel } from "../src/models/HistoryModel.js";
import { AppViewModel } from "../src/viewmodels/AppViewModel.js";

const bank = new QuestionBankModel(SUBJECTS, QUESTIONS);

test("banco: todo tópico das questões existe no edital e há 4+ alternativas únicas", () => {
  for (const question of QUESTIONS) {
    const subject = SUBJECTS.find((s) => s.id === question.subjectId);
    assert.ok(subject?.topics.some((t) => t.id === question.topicId), `${question.id}: tópico inválido`);
    assert.ok(question.options.length >= 4, `${question.id}: poucas alternativas`);
    assert.equal(new Set(question.options).size, question.options.length, `${question.id}: alternativas repetidas`);
  }
});

test("banco: cada tópico do edital tem questões e há o bastante para a prova completa", () => {
  for (const subject of SUBJECTS) {
    assert.ok(bank.count({ subjectId: subject.id }) >= subject.examCount, `${subject.id}: poucas questões`);
    for (const topic of subject.topics) {
      assert.ok(bank.count({ subjectId: subject.id, topicIds: [topic.id] }) > 0, `${topic.id}: sem questões`);
    }
  }
});

test("Conhecimentos Específicos tem pelo menos 2.000 questões únicas e cobre todos os tópicos", () => {
  const questions = QUESTIONS.filter((question) => question.subjectId === "esp");
  assert.ok(questions.length >= 2_000, `esperadas 2.000 questões, encontradas ${questions.length}`);
  assert.equal(new Set(questions.map((question) => question.text)).size, questions.length, "há enunciados duplicados");
  for (const topic of SUBJECTS.find((subject) => subject.id === "esp").topics) {
    assert.ok(questions.filter((question) => question.topicId === topic.id).length >= 100, `${topic.id}: menos de 100 questões`);
  }
});

test("prova completa tem 50 questões distribuídas por disciplina, sem repetição", () => {
  const questions = bank.pickFullExam();
  assert.equal(questions.length, EXAM.totalQuestions);
  assert.equal(new Set(questions.map((q) => q.id)).size, 50);
  for (const subject of SUBJECTS) {
    assert.equal(questions.filter((q) => q.subjectId === subject.id).length, subject.examCount);
  }
});

test("embaralhamento mantém o índice da alternativa correta", () => {
  const original = new Map(QUESTIONS.map((q) => [q.id, q.options[q.answer]]));
  for (const q of bank.pick({ count: 200 })) {
    assert.equal(q.options[q.correct], original.get(q.id));
  }
});

test("filtro por disciplina e conteúdo respeita a quantidade pedida", () => {
  const picked = bank.pick({ subjectId: "esp", topicIds: ["kubernetes"], count: 3 });
  assert.equal(picked.length, 3);
  assert.ok(picked.every((q) => q.subjectId === "esp" && q.topicId === "kubernetes"));
});

test("resultado agrega acertos, erros e brancos por disciplina e conteúdo", () => {
  const questions = bank.pick({ subjectId: "mat", count: 4 });
  const exam = ExamModel.create({ id: "t", title: "t", mode: "custom", questions, now: 0 });
  exam.answer(0, questions[0].correct);
  exam.answer(1, (questions[1].correct + 1) % questions[1].options.length);
  exam.finish(1000);
  const result = exam.result();
  assert.deepEqual([result.correct, result.wrong, result.blank, result.percent], [1, 1, 2, 25]);
  assert.equal(result.subjects.length, 1);
  assert.equal(result.topics.reduce((sum, t) => sum + t.total, 0), 4);
});

test("selecionar a alternativa marcada de novo remove a resposta", () => {
  const exam = ExamModel.create({ id: "t", title: "t", mode: "custom", questions: bank.pick({ count: 2 }) });
  exam.answer(0, 1);
  exam.answer(0, 1);
  assert.equal(exam.answers[0], null);
});

test("cronômetro expira e a finalização não ultrapassa o prazo", () => {
  const exam = ExamModel.create({ id: "t", title: "t", mode: "full", questions: bank.pick({ count: 2 }), durationMinutes: 1, now: 0 });
  assert.equal(exam.isExpired(59_999), false);
  assert.equal(exam.isExpired(60_000), true);
  exam.finish(500_000);
  assert.equal(exam.result().elapsedMs, 60_000);
});

test("histórico persiste, limita entradas e guarda prova ativa", () => {
  const store = new Map();
  const storage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) };
  const history = new HistoryModel(storage);
  for (let i = 0; i < 35; i++) history.add({ id: String(i), title: "x" }, { total: 1 });
  assert.equal(history.list().length, 30);
  assert.equal(history.list()[0].id, "34");
  history.saveActive({ id: "a" });
  assert.equal(history.loadActive().id, "a");
  history.clearActive();
  assert.equal(history.loadActive(), null);
});

test("modo treino não tem cronômetro, bloqueia resposta após feedback e salva a sessão", () => {
  const store = new Map();
  const storage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) };
  const history = new HistoryModel(storage);
  const vm = new AppViewModel(bank, history);
  vm.init();
  vm.setMode("training");
  vm.startCustomExam();

  const exam = vm.state.exam;
  assert.equal(exam.isTraining, true);
  assert.equal(exam.isTimed, false);
  const correct = exam.questions[0].correct;
  vm.selectOption(correct);
  vm.selectOption((correct + 1) % exam.questions[0].options.length);
  assert.equal(exam.answers[0], correct);
  assert.equal(history.loadActive().answers[0], correct);

  vm.confirmFinish();
  assert.equal(history.list()[0].mode, "training");
});

test("histórico recomenda o conteúdo mais fraco após ao menos três respostas de treino", () => {
  const store = new Map();
  const storage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) };
  const history = new HistoryModel(storage);
  history.add(
    { id: "training-1", mode: "training" },
    { topics: [
      { id: "weak", subjectId: "mat", name: "Álgebra", total: 2, correct: 0, wrong: 2 },
      { id: "strong", subjectId: "mat", name: "Geometria", total: 2, correct: 2, wrong: 0 },
    ] },
  );
  history.add(
    { id: "training-2", mode: "training" },
    { topics: [
      { id: "weak", subjectId: "mat", name: "Álgebra", total: 1, correct: 1, wrong: 0 },
      { id: "skipped", subjectId: "mat", name: "Sem resposta", total: 4, correct: 0, wrong: 0 },
    ] },
  );
  history.add(
    { id: "simulated-1", mode: "custom" },
    { topics: [{ id: "other", subjectId: "mat", name: "Outro", total: 5, correct: 0 }] },
  );

  assert.equal(history.learningInsights().focus.name, "Álgebra");
  assert.equal(history.learningInsights().focus.percent, 33);
  assert.equal(history.learningInsights().topics.some((topic) => topic.id === "skipped"), false);
});
