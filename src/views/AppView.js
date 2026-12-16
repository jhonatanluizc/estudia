import { h, mount, delegate } from "../core/dom.js";
import { renderHome } from "./HomeView.js";
import { renderConfig } from "./ConfigView.js";
import { renderExam, updateTimer } from "./ExamView.js";
import { renderResult } from "./ResultView.js";
import { renderHistory } from "./HistoryView.js";

const SCREENS = {
  home: renderHome,
  config: renderConfig,
  exam: renderExam,
  result: renderResult,
  history: renderHistory,
};

export class AppView {
  #root;
  #vm;
  #timerId = null;

  constructor(root, viewModel) {
    this.#root = root;
    this.#vm = viewModel;
  }

  start() {
    this.#vm.on("change", (state) => this.#render(state));
    this.#vm.on("tick", (remainingMs) => updateTimer(this.#root, remainingMs));
    this.#bindEvents();
    this.#timerId = setInterval(() => this.#vm.tick(), 1000);
    this.#vm.init();
  }

  #render(state) {
    const screen = SCREENS[state.screen](state);
    const notice = state.notice && h("div", { class: "card mb-4 flex items-center justify-between gap-3 border-brand text-sm", role: "status" },
      h("span", {}, state.notice),
      h("button", { class: "btn-ghost px-2 py-1", "data-action": "dismiss-notice" }, "Fechar"));

    mount(this.#root,
      h("header", { class: "mb-6 flex items-center justify-between" },
        h("button", { class: "text-xl font-semibold tracking-tight", "data-action": "go-home" },
          "Estudia", h("span", { class: "text-brand" }, ".")),
        state.screen === "home" && h("button", { class: "btn-ghost", "data-action": "open-history" }, "Histórico")),
      notice,
      screen);

    if (state.screen === "exam" && !state.exam.isFinished) window.scrollTo({ top: 0 });
  }

  #bindEvents() {
    const vm = this.#vm;
    const index = (el) => Number.parseInt(el.dataset.index, 10);

    const clicks = {
      "go-home": () => vm.goHome(),
      "open-config": () => vm.openConfig(),
      "open-history": () => vm.openHistory(),
      "start-full": () => vm.startFullExam(),
      "start-custom": () => vm.startCustomExam(),
      "set-mode": (el) => vm.setMode(el.dataset.mode),
      "resume-active": () => vm.resumeActive(),
      "discard-active": () => confirm("Descartar o simulado em andamento?") && vm.discardActive(),
      "select-option": (el) => vm.selectOption(index(el)),
      goto: (el) => vm.goTo(index(el)),
      next: () => vm.next(),
      prev: () => vm.prev(),
      "toggle-flag": () => vm.toggleFlag(),
      "request-finish": () => vm.requestFinish(),
      "cancel-finish": () => vm.cancelFinish(),
      "confirm-finish": () => vm.confirmFinish(),
      "start-review": () => vm.startReview(),
      "back-to-result": () => vm.backToResult(),
      "back-from-result": () => vm.backFromResult(),
      "open-result": (el) => vm.openResult(el.dataset.id),
      "delete-entry": (el) => confirm("Excluir este simulado do histórico?") && vm.deleteEntry(el.dataset.id),
      "clear-history": () => confirm("Apagar todo o histórico?") && vm.clearHistory(),
      "dismiss-notice": () => vm.dismissNotice(),
    };

    const changes = {
      "set-subject": (el) => vm.setSubject(el.value),
      "toggle-topic": (el) => vm.toggleTopic(el.dataset.id),
      "set-count": (el) => vm.setCount(el.value),
      "set-timed": (el) => vm.setTimed(el.checked),
    };

    delegate(this.#root, "click", (action, el) => {
      if (el.tagName === "INPUT" || el.tagName === "SELECT") return;
      clicks[action]?.(el);
    });
    delegate(this.#root, "change", (action, el) => changes[action]?.(el));
  }
}
