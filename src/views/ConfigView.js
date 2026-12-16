import { h } from "../core/dom.js";

export function renderConfig(state) {
  const { config, subjects } = state;
  const unavailable = config.available === 0;

  return h("section", { class: "mx-auto max-w-2xl space-y-5" },
    h("div", {},
      h("h2", { class: "text-lg font-semibold" }, "Configurar prática"),
      h("p", { class: "text-sm text-muted" }, "Escolha como praticar e filtre por disciplina, conteúdo e quantidade.")),

    h("div", { class: "card space-y-5" },
      h("fieldset", { class: "space-y-2" },
        h("legend", { class: "text-sm font-medium" }, "Modo de estudo"),
        h("div", { class: "grid gap-2 sm:grid-cols-2" },
          [["training", "Treino", "Sem cronômetro, com correção e explicação após cada resposta."],
            ["simulated", "Simulado", "Responda tudo e confira o resultado ao finalizar."]].map(([mode, title, description]) =>
            h("button", {
              type: "button",
              class: `rounded-control border p-3 text-left ${config.mode === mode ? "border-brand bg-brand-soft" : "border-line hover:bg-subtle"}`,
              "data-action": "set-mode",
              "data-mode": mode,
              "aria-pressed": config.mode === mode,
            },
              h("span", { class: "block text-sm font-medium" }, title),
              h("span", { class: "mt-1 block text-xs text-muted" }, description))))),

      h("div", { class: "space-y-1.5" },
        h("label", { class: "text-sm font-medium", for: "subject" }, "Disciplina"),
        h("select", { id: "subject", class: "field", "data-action": "set-subject" },
          h("option", { value: "", selected: config.subjectId === "" }, "Todas as disciplinas"),
          subjects.map((s) => h("option", { value: s.id, selected: config.subjectId === s.id }, s.name)))),

      config.subjectId && h("fieldset", { class: "space-y-2" },
        h("legend", { class: "text-sm font-medium" }, "Conteúdos"),
        h("p", { class: "text-xs text-muted" }, "Sem seleção, todos os conteúdos da disciplina são incluídos."),
        h("div", { class: "grid gap-1.5 sm:grid-cols-2" },
          config.topics.map((topic) => h("label", {
            class: "flex cursor-pointer items-center gap-2 rounded-control border border-line px-3 py-2 text-sm hover:bg-subtle",
          },
            h("input", {
              type: "checkbox",
              class: "accent-brand",
              "data-action": "toggle-topic",
              "data-id": topic.id,
              checked: config.topicIds.includes(topic.id),
              disabled: topic.available === 0,
            }),
            h("span", { class: "flex-1" }, topic.name),
            h("span", { class: "font-mono text-xs text-muted" }, String(topic.available)))))),

      h("div", { class: "grid gap-4 sm:grid-cols-2" },
        h("div", { class: "space-y-1.5" },
          h("label", { class: "text-sm font-medium", for: "count" }, "Quantidade de questões"),
          h("input", {
            id: "count", type: "number", class: "field", min: 1, max: Math.max(config.available, 1),
            value: config.count, disabled: unavailable, "data-action": "set-count",
          }),
          h("p", { class: "text-xs text-muted" }, `${config.available} disponíveis nos filtros atuais`)),
        config.mode === "simulated" && h("div", { class: "space-y-1.5" },
          h("span", { class: "text-sm font-medium" }, "Tempo"),
          h("label", { class: "flex cursor-pointer items-center gap-2 text-sm" },
            h("input", { type: "checkbox", class: "accent-brand", "data-action": "set-timed", checked: config.timed }),
            `Cronometrado (${config.durationMinutes} min)`),
          h("p", { class: "text-xs text-muted" }, "Proporcional ao tempo da prova: 3,6 min por questão."))),
    ),

    h("div", { class: "flex justify-end gap-2" },
      h("button", { class: "btn-ghost", "data-action": "go-home" }, "Cancelar"),
      h("button", { class: "btn-primary", "data-action": "start-custom", disabled: unavailable },
        config.mode === "training" ? "Começar treino" : "Iniciar simulado")));
}
