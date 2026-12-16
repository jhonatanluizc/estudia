import { h } from "../core/dom.js";
import { formatDate, formatDuration, scoreTone } from "../core/format.js";

function bar(percent) {
  const fill = h("div", { class: `h-full rounded-full ${scoreTone(percent).bar}` });
  fill.style.width = `${percent}%`;
  return h("div", { class: "h-2 w-full overflow-hidden rounded-full bg-subtle" }, fill);
}

function stat(label, value, tone = "") {
  return h("div", {},
    h("p", { class: "text-xs text-muted" }, label),
    h("p", { class: `text-xl font-semibold ${tone}` }, String(value)));
}

export function renderResult(state) {
  const { exam } = state;
  const result = exam.data.result ?? exam.result();
  const fromHistory = state.resultReturn === "history";

  return h("section", { class: "space-y-5" },
    h("div", { class: "card space-y-5" },
      h("div", { class: "flex flex-wrap items-start justify-between gap-3" },
        h("div", {},
          h("h2", { class: "text-lg font-semibold" }, exam.title),
          h("p", { class: "text-sm text-muted" },
            `${exam.isTraining ? "Treino" : "Simulado"} · ${formatDate(exam.data.startedAt)}${exam.isTraining ? "" : ` · ${formatDuration(result.elapsedMs)}`}`)),
        h("p", { class: `text-4xl font-semibold ${scoreTone(result.percent).text}` }, `${result.percent}%`)),
      h("div", { class: "grid grid-cols-2 gap-4 sm:grid-cols-4" },
        stat("Questões", result.total),
        stat("Acertos", result.correct, "text-success"),
        stat("Erros", result.wrong, "text-danger"),
        stat("Em branco", result.blank, "text-muted")),
      h("div", { class: "flex flex-wrap gap-2" },
        h("button", { class: "btn-primary", "data-action": "start-review" }, "Ver gabarito e comentários"),
        h("button", { class: "btn-secondary", "data-action": "back-from-result" }, fromHistory ? "Voltar ao histórico" : "Início"))),

    h("div", { class: "card space-y-4" },
      h("h3", { class: "font-semibold" }, "Desempenho por disciplina"),
      result.subjects.map((s) => h("div", { class: "space-y-1" },
        h("div", { class: "flex justify-between text-sm" },
          h("span", {}, s.name),
          h("span", { class: "font-mono text-muted" }, `${s.correct}/${s.total} · ${s.percent}%`)),
        bar(s.percent)))),

    h("div", { class: "card space-y-4" },
      h("h3", { class: "font-semibold" }, "Desempenho por conteúdo"),
      h("div", { class: "overflow-x-auto" },
        h("table", { class: "w-full text-left text-sm" },
          h("thead", {}, h("tr", { class: "border-b border-line text-xs text-muted" },
            ["Conteúdo", "Acertos", "Erros", "Branco", "%"].map((label, i) =>
              h("th", { class: `py-2 font-medium ${i ? "text-right" : ""}` }, label)))),
          h("tbody", {},
            [...result.topics].sort((a, b) => a.percent - b.percent).map((t) => h("tr", { class: "border-b border-line last:border-0" },
              h("td", { class: "py-2 pr-2" },
                h("span", {}, t.name), h("span", { class: "block text-xs text-muted" }, t.subjectName)),
              h("td", { class: "py-2 text-right font-mono" }, String(t.correct)),
              h("td", { class: "py-2 text-right font-mono" }, String(t.wrong)),
              h("td", { class: "py-2 text-right font-mono" }, String(t.blank)),
              h("td", { class: `py-2 text-right font-mono font-semibold ${scoreTone(t.percent).text}` }, `${t.percent}%`))))))));
}
