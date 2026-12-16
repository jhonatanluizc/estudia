import { h } from "../core/dom.js";
import { formatClock, letter } from "../core/format.js";

const OPTION_BASE = "flex w-full items-start gap-3 rounded-control border px-4 py-3 text-left text-sm transition-colors";

function questionText(text) {
  return text.split(/«([^»]+)»/g).map((part, index) =>
    index % 2 ? h("strong", { class: "font-semibold" }, part) : part);
}

function optionClass(exam, index, optionIndex) {
  const chosen = exam.answers[index] === optionIndex;
  if (!exam.isFinished) {
    if (exam.isTraining && exam.answers[index] !== null) {
      if (optionIndex === exam.questions[index].correct) return `${OPTION_BASE} border-success bg-success-soft`;
      if (chosen) return `${OPTION_BASE} border-danger bg-danger-soft`;
      return `${OPTION_BASE} border-line bg-surface`;
    }
    return chosen
      ? `${OPTION_BASE} border-brand bg-brand-soft`
      : `${OPTION_BASE} border-line bg-surface hover:bg-subtle`;
  }
  if (optionIndex === exam.questions[index].correct) return `${OPTION_BASE} border-success bg-success-soft`;
  if (chosen) return `${OPTION_BASE} border-danger bg-danger-soft`;
  return `${OPTION_BASE} border-line bg-surface`;
}

function paletteClass(exam, index) {
  const base = "h-9 w-9 rounded-control border text-sm font-medium transition-colors";
  const ring = index === exam.current ? "ring-2 ring-brand ring-offset-1" : "";
  const flagged = !exam.isFinished && exam.flags[index] ? "border-2 border-warning!" : "";
  let tone = "border-line bg-surface text-ink hover:bg-subtle";
  if (exam.isFinished) {
    const status = exam.statusOf(index);
    if (status === "correct") tone = "border-success bg-success-soft text-success";
    else if (status === "wrong") tone = "border-danger bg-danger-soft text-danger";
    else tone = "border-line bg-surface text-muted";
  } else if (exam.isTraining && exam.answers[index] !== null) {
    tone = exam.statusOf(index) === "correct"
      ? "border-success bg-success-soft text-success"
      : "border-danger bg-danger-soft text-danger";
  } else if (exam.answers[index] !== null) {
    tone = "border-brand bg-brand text-white";
  }
  return [base, tone, flagged, ring].filter(Boolean).join(" ");
}

function header(exam) {
  const remaining = exam.remainingMs();
  return h("div", { class: "card flex flex-wrap items-center justify-between gap-3" },
    h("div", {},
      h("h2", { class: "font-semibold" }, exam.title),
      h("p", { class: "text-sm text-muted" },
        exam.isFinished ? "Revisão de gabarito" : `${exam.answeredCount}/${exam.questions.length} respondidas${exam.isTraining ? " · Treino" : ""}`)),
    h("div", { class: "flex items-center gap-3" },
      !exam.isFinished && remaining !== null &&
        h("span", { class: "font-mono text-lg font-semibold", "data-role": "timer", "aria-live": "off" }, formatClock(remaining)),
      exam.isFinished
        ? h("button", { class: "btn-secondary", "data-action": "back-to-result" }, "Voltar ao resultado")
        : h("button", { class: "btn-primary", "data-action": "request-finish" }, "Finalizar")));
}

function questionCard(exam) {
  const index = exam.current;
  const question = exam.questions[index];
  const last = index === exam.questions.length - 1;

  return h("article", { class: "card space-y-4" },
    h("div", { class: "flex flex-wrap items-center justify-between gap-2" },
      h("div", { class: "flex flex-wrap items-center gap-2 text-xs" },
        h("span", { class: "font-mono text-sm font-semibold" }, `Questão ${index + 1}/${exam.questions.length}`),
        h("span", { class: "rounded-full bg-brand-soft px-2 py-0.5 text-brand" }, question.subjectName),
        h("span", { class: "rounded-full bg-subtle px-2 py-0.5 text-muted" }, question.topicName)),
      !exam.isFinished && h("button", { class: "btn-ghost px-2 py-1", "data-action": "toggle-flag" },
        exam.flags[index] ? "Desmarcar revisão" : "Marcar para revisão")),

    h("p", { class: "whitespace-pre-line leading-relaxed" }, questionText(question.text)),

    h("div", { class: "space-y-2", role: "group", "aria-label": "Alternativas" },
      question.options.map((text, optionIndex) => h("button", {
        type: "button",
        class: optionClass(exam, index, optionIndex),
        "data-action": "select-option",
        "data-index": optionIndex,
        disabled: exam.isFinished || (exam.isTraining && exam.answers[index] !== null),
      },
        h("span", { class: "font-mono font-semibold" }, `${letter(optionIndex)})`),
        h("span", {}, questionText(text))))),

    (exam.isFinished || (exam.isTraining && exam.answers[index] !== null)) && reviewBox(exam, index),

    h("div", { class: "flex justify-between pt-2" },
      h("button", { class: "btn-secondary", "data-action": "prev", disabled: index === 0 }, "Anterior"),
      h("button", { class: "btn-secondary", "data-action": "next", disabled: last }, "Próxima")));
}

function reviewBox(exam, index) {
  const question = exam.questions[index];
  const status = exam.statusOf(index);
  const label = { correct: "Você acertou.", wrong: "Você errou.", blank: "Não respondida." }[status];
  return h("div", { class: "rounded-control bg-subtle p-4 text-sm" },
    h("p", { class: "font-semibold", role: exam.isTraining && !exam.isFinished ? "status" : null },
      `${label}${exam.isTraining && !exam.isFinished ? " " : " Gabarito: "}${exam.isTraining && !exam.isFinished ? `Resposta correta: ${letter(question.correct)}.` : ""}`),
    h("p", { class: "mt-1 text-muted" }, questionText(question.explanation)));
}

function palette(exam) {
  return h("aside", { class: "card h-fit" },
    h("h3", { class: "mb-3 text-sm font-medium" }, "Questões"),
    h("div", { class: "flex flex-wrap gap-1.5" },
      exam.questions.map((_, index) => h("button", {
        type: "button",
        class: paletteClass(exam, index),
        "data-action": "goto",
        "data-index": index,
        "aria-label": `Ir para a questão ${index + 1}`,
      }, String(index + 1)))),
    !exam.isFinished && h("p", { class: "mt-3 text-xs text-muted" }, "Contorno laranja: marcada para revisão."));
}

function finishDialog(exam) {
  const blanks = exam.questions.length - exam.answeredCount;
  return h("div", { class: "fixed inset-0 z-10 flex items-center justify-center bg-ink/50 p-4", role: "dialog", "aria-modal": "true" },
    h("div", { class: "card w-full max-w-sm space-y-4" },
      h("h3", { class: "text-lg font-semibold" }, "Finalizar simulado?"),
      h("p", { class: "text-sm text-muted" },
        blanks
          ? `Você ainda tem ${blanks} questão(ões) sem resposta. Depois de finalizar não será possível alterar as respostas.`
          : "Todas as questões foram respondidas. Depois de finalizar não será possível alterar as respostas."),
      h("div", { class: "flex justify-end gap-2" },
        h("button", { class: "btn-ghost", "data-action": "cancel-finish" }, "Continuar prova"),
        h("button", { class: "btn-primary", "data-action": "confirm-finish" }, "Finalizar"))));
}

export function renderExam(state) {
  const { exam, confirmingFinish } = state;
  return h("section", { class: "space-y-4" },
    header(exam),
    h("div", { class: "grid items-start gap-4 lg:grid-cols-[1fr_16rem]" }, questionCard(exam), palette(exam)),
    confirmingFinish && !exam.isFinished && finishDialog(exam));
}

export function updateTimer(root, remainingMs) {
  const timer = root.querySelector("[data-role='timer']");
  if (!timer) return;
  timer.textContent = formatClock(remainingMs);
  timer.classList.toggle("text-danger", remainingMs <= 5 * 60_000);
}
