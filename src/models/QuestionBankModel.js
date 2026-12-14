const shuffle = (list, rng) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

export class QuestionBankModel {
  #subjects;
  #questions;
  #rng;

  constructor(subjects, questions, rng = Math.random) {
    this.#subjects = subjects;
    this.#questions = questions;
    this.#rng = rng;
  }

  get subjects() {
    return this.#subjects;
  }

  getSubject(subjectId) {
    return this.#subjects.find((s) => s.id === subjectId) ?? null;
  }

  topicsOf(subjectId) {
    const subject = this.getSubject(subjectId);
    if (!subject) return [];
    return subject.topics.map((topic) => ({ ...topic, available: this.count({ subjectId, topicIds: [topic.id] }) }));
  }

  count({ subjectId = null, topicIds = [] } = {}) {
    return this.#filter(subjectId, topicIds).length;
  }

  // Sorteia questões e embaralha as alternativas, registrando o índice da correta.
  pick({ subjectId = null, topicIds = [], count }) {
    const pool = shuffle(this.#filter(subjectId, topicIds), this.#rng).slice(0, count);
    return pool.map((question) => this.#prepare(question));
  }

  // Prova completa: sorteia a quantidade oficial de cada disciplina, na ordem do edital.
  pickFullExam() {
    return this.#subjects.flatMap((subject) =>
      this.pick({ subjectId: subject.id, count: subject.examCount }),
    );
  }

  #filter(subjectId, topicIds) {
    return this.#questions.filter(
      (q) => (!subjectId || q.subjectId === subjectId) && (!topicIds.length || topicIds.includes(q.topicId)),
    );
  }

  #prepare(question) {
    const subject = this.getSubject(question.subjectId);
    const topic = subject.topics.find((t) => t.id === question.topicId);
    const order = shuffle(question.options.map((text, index) => ({ text, index })), this.#rng);
    return {
      id: question.id,
      subjectId: subject.id,
      subjectName: subject.name,
      topicId: topic.id,
      topicName: topic.name,
      text: question.text,
      options: order.map((o) => o.text),
      correct: order.findIndex((o) => o.index === question.answer),
      explanation: question.explanation,
    };
  }
}
