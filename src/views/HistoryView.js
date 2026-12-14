import { h } from "../core/dom.js";
import { formatDate, formatDuration, scoreTone } from "../core/format.js";

export function renderHistory(state) {
  const { history } = state;

  return h("section", { class: "mx-auto max-w-3xl space-y-4" },
    h("div", { class: "flex items-center justify-between" },
      h("h2", { class: "text-lg font-semibold" }, "Histórico"),
      history.length > 0 && h("button", { class: "btn-ghost", "data-action": "clear-history" }, "Limpar tudo")),

    history.length === 0
      ? h("div", { class: "card text-center text-sm text-muted" }, "Nenhum simulado finalizado ainda.")
      : h("ul", { class: "space-y-2" },
        history.map((entry) => h("li", { class: "card flex flex-wrap items-center justify-between gap-3 py-4" },
          h("div", {},
            h("p", { class: "font-medium" }, entry.title),
            h("p", { class: "text-xs text-muted" },
              `${formatDate(entry.startedAt)} · ${entry.result.total} questões · ${formatDuration(entry.result.elapsedMs)}`)),
          h("div", { class: "flex items-center gap-2" },
            h("span", { class: `font-mono text-lg font-semibold ${scoreTone(entry.result.percent).text}` }, `${entry.result.percent}%`),
            h("button", { class: "btn-secondary", "data-action": "open-result", "data-id": entry.id }, "Abrir"),
            h("button", { class: "btn-ghost", "data-action": "delete-entry", "data-id": entry.id, "aria-label": "Excluir" }, "Excluir"))))),

    h("button", { class: "btn-ghost", "data-action": "go-home" }, "Voltar"));
}
