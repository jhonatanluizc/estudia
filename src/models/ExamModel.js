const emptyStats = () => ({ total: 0, correct: 0, wrong: 0, blank: 0 });

const withPercent = (stats) => ({
  ...stats,
  percent: stats.total ? Math.round((stats.correct / stats.total) * 100) : 0,
});

export class ExamModel {
  #data;

  constructor(data) {
    this.#data = data;
  }

  static create({ id, title, mode, questions, durationMinutes = null, now = Date.now() }) {
    return new ExamModel({
      id,
      title,
      mode,
      startedAt: now,
      durationMs: durationMinutes ? durationMinutes * 60_000 : null,
      finishedAt: null,
      questions,
      answers: questions.map(() => null),
      flags: questions.map(() => false),
      current: 0,
    });
  }

  get data() {
    return this.#data;
  }
  get id() {
    return this.#data.id;
  }
  get title() {
    return this.#data.title;
  }
  get questions() {
    return this.#data.questions;
  }
  get answers() {
    return this.#data.answers;
  }
  get flags() {
    return this.#data.flags;
  }
  get current() {
    return this.#data.current;
  }
  get isFinished() {
    return this.#data.finishedAt !== null;
  }
  get isTimed() {
    return this.#data.durationMs !== null;
  }
  get isTraining() {
    return this.#data.mode === "training";
  }
  get answeredCount() {
    return this.#data.answers.filter((a) => a !== null).length;
  }

  goTo(index) {
    if (index >= 0 && index < this.questions.length) this.#data.current = index;
  }

  // Selecionar a alternativa já marcada remove a resposta.
  answer(index, option) {
    if (this.isFinished) return;
    const answers = this.#data.answers;
    if (this.isTraining && answers[index] !== null) return;
    answers[index] = answers[index] === option ? null : option;
  }

  toggleFlag(index) {
    if (this.isFinished) return;
    this.#data.flags[index] = !this.#data.flags[index];
  }

  remainingMs(now = Date.now()) {
    if (!this.isTimed) return null;
    return Math.max(0, this.#data.startedAt + this.#data.durationMs - now);
  }

  isExpired(now = Date.now()) {
    return this.isTimed && this.remainingMs(now) === 0;
  }

  finish(now = Date.now()) {
    if (this.isFinished) return;
    const deadline = this.isTimed ? this.#data.startedAt + this.#data.durationMs : now;
    this.#data.finishedAt = Math.min(now, deadline);
  }

  statusOf(index) {
    const answer = this.#data.answers[index];
    if (answer === null) return "blank";
    return answer === this.questions[index].correct ? "correct" : "wrong";
  }

  result() {
    const overall = emptyStats();
    const subjects = new Map();
    const topics = new Map();

    this.questions.forEach((question, index) => {
      const status = this.statusOf(index);
      const subjectKey = question.subjectId;
      const topicKey = `${question.subjectId}/${question.topicId}`;
      if (!subjects.has(subjectKey)) subjects.set(subjectKey, { id: question.subjectId, name: question.subjectName, ...emptyStats() });
      if (!topics.has(topicKey)) topics.set(topicKey, { id: question.topicId, name: question.topicName, subjectId: question.subjectId, subjectName: question.subjectName, ...emptyStats() });

      for (const bucket of [overall, subjects.get(subjectKey), topics.get(topicKey)]) {
        bucket.total += 1;
        if (status === "correct") bucket.correct += 1;
        else if (status === "wrong") bucket.wrong += 1;
        else bucket.blank += 1;
      }
    });

    const finishedAt = this.#data.finishedAt ?? Date.now();
    return {
      ...withPercent(overall),
      elapsedMs: finishedAt - this.#data.startedAt,
      subjects: [...subjects.values()].map(withPercent),
      topics: [...topics.values()].map(withPercent),
    };
  }
}
