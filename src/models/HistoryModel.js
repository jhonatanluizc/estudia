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
