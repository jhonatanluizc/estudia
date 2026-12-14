import { portugues } from "./questions.pt.js";
import { matematica } from "./questions.mat.js";
import { raciocinio } from "./questions.rl.js";
import { especificosInfra } from "./questions.esp.infra.js";
import { especificosDev } from "./questions.esp.dev.js";
import { especificosPool } from "./questions.esp.pool.js";

const bySubject = {
  pt: portugues,
  mat: matematica,
  rl: raciocinio,
  esp: [...especificosInfra, ...especificosDev, ...especificosPool],
};

export const QUESTIONS = Object.entries(bySubject).flatMap(([subjectId, list]) =>
  list.map((item, index) => ({
    id: `${subjectId}-${String(index + 1).padStart(3, "0")}`,
    subjectId,
    topicId: item.topic,
    text: item.text,
    options: item.options,
    answer: 0,
    explanation: item.explanation,
  })),
);
