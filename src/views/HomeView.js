import { h } from "../core/dom.js";
import { formatClock } from "../core/format.js";

export function renderHome(state) {
  const { fullExam, subjects, active } = state;
  const totalQuestions = subjects.reduce((sum, s) => sum + s.examCount, 0);

  return h("section", { class: "space-y-6" },
    active && h("div", { class: "card flex flex-wrap items-center justify-between gap-4 border-brand" },
      h("div", {},
        h("p", { class: "text-sm font-medium text-brand" }, "Simulado em andamento"),
        h("p", { class: "mt-1 text-sm text-muted" },
          `${active.title} · ${active.answered}/${active.total} respondidas`,
          active.remainingMs !== null && ` · restam ${formatClock(active.remainingMs)}`)),
      h("div", { class: "flex gap-2" },
        h("button", { class: "btn-ghost", "data-action": "discard-active" }, "Descartar"),
        h("button", { class: "btn-primary", "data-action": "resume-active" }, "Continuar"))),

    h("div", { class: "grid gap-4 md:grid-cols-2" },
      h("article", { class: "card flex flex-col" },
        h("h2", { class: "text-lg font-semibold" }, "Simulado completo"),
        h("p", { class: "mt-1 text-sm text-muted" },
          `${totalQuestions} questões em ${fullExam.durationMinutes} minutos, no formato da prova.`),
        h("ul", { class: "mt-4 space-y-1 text-sm" },
          subjects.map((s) => h("li", { class: "flex justify-between border-b border-line py-1 last:border-0" },
            h("span", {}, s.name), h("span", { class: "font-mono text-muted" }, String(s.examCount))))),
        h("button", { class: "btn-primary mt-5", "data-action": "start-full" }, "Iniciar simulado completo")),

      h("article", { class: "card flex flex-col" },
        h("h2", { class: "text-lg font-semibold" }, "Prática personalizada"),
        h("p", { class: "mt-1 text-sm text-muted" },
          "Escolha entre treino com feedback imediato ou simulado e filtre disciplinas e conteúdos."),
        h("div", { class: "mt-auto flex flex-col gap-2 pt-5" },
          h("button", { class: "btn-primary", "data-action": "open-config" }, "Configurar prática"),
          h("button", { class: "btn-secondary", "data-action": "open-history" }, "Ver histórico e desempenho")))));
}
