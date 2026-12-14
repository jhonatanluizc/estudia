// Formato: q(tópico, enunciado, alternativa correta, [alternativas incorretas], comentário)
// A ordem das alternativas é embaralhada em tempo de execução.
export const q = (topic, text, correct, wrong, explanation) => ({
  topic,
  text,
  options: [correct, ...wrong],
  explanation,
});
