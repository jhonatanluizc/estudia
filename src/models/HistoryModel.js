const HISTORY_KEY = "estudia:v1:history";
const ACTIVE_KEY = "estudia:v1:active";
const MAX_ENTRIES = 30;

export class HistoryModel {
  #storage;

  constructor(storage = globalThis.localStorage) {
    this.#storage = storage;
  }

  list() {
    return this.#read(HISTORY_KEY, []);
  }

  get(id) {
    return this.list().find((entry) => entry.id === id) ?? null;
  }

  learningInsights() {
    const topics = new Map();
    for (const entry of this.list()) {
      if (entry.mode !== "training") continue;
      for (const topic of entry.result?.topics ?? []) {
        const attempted = topic.correct + topic.wrong;
        if (!attempted) continue;
        const key = `${topic.subjectId}/${topic.id}`;
        const aggregate = topics.get(key) ?? { ...topic, total: 0, correct: 0 };
        aggregate.total += attempted;
        aggregate.correct += topic.correct;
        topics.set(key, aggregate);
      }
    }

    const byTopic = [...topics.values()].map((topic) => ({
      ...topic,
      percent: topic.total ? Math.round((topic.correct / topic.total) * 100) : 0,
    }));
    const focus = byTopic
      .filter((topic) => topic.total >= 3)
      .sort((a, b) => a.percent - b.percent || b.total - a.total)[0] ?? null;
    return { topics: byTopic, focus };
  }

  // Guarda o simulado finalizado completo para permitir revisão posterior.
  add(examData, result) {
    const entries = [{ ...examData, result }, ...this.list().filter((e) => e.id !== examData.id)];
    this.#write(HISTORY_KEY, entries.slice(0, MAX_ENTRIES));
  }

  remove(id) {
    this.#write(HISTORY_KEY, this.list().filter((entry) => entry.id !== id));
  }

  clear() {
    this.#storage.removeItem(HISTORY_KEY);
  }

  loadActive() {
    return this.#read(ACTIVE_KEY, null);
  }

  saveActive(examData) {
    this.#write(ACTIVE_KEY, examData);
  }

  clearActive() {
    this.#storage.removeItem(ACTIVE_KEY);
  }

  #read(key, fallback) {
    try {
      const raw = this.#storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  #write(key, value) {
    try {
      this.#storage.setItem(key, JSON.stringify(value));
    } catch {
      // Cota excedida ou storage indisponível: a aplicação segue funcionando sem persistência.
    }
  }
}
