import { q } from "./questionFactory.js";

export const raciocinio = [
  q("relacoes", "Ana é mais alta que Bia, e Bia é mais alta que Carla. Quem é a mais baixa?", "Carla", ["Ana", "Bia", "Não é possível determinar"], "Ordem decrescente de altura: Ana > Bia > Carla."),
  q("relacoes", "Pedro, Lucas e João são médico, engenheiro e professor (não necessariamente nessa ordem). Pedro não é médico nem engenheiro; Lucas não é médico. Quem é o médico?", "João", ["Pedro", "Lucas", "Não é possível determinar"], "Pedro é professor; Lucas não é médico, logo é engenheiro; João é médico."),
  q("relacoes", "Em uma fila, Marcos está na frente de Rui e atrás de Léo. Quem está no meio da fila?", "Marcos", ["Léo", "Rui", "Não é possível determinar"], "A ordem é Léo, Marcos, Rui."),
  q("estruturas", "A negação de «Todos os gatos são pardos» é:", "Existe pelo menos um gato que não é pardo.", ["Nenhum gato é pardo.", "Todos os gatos não são pardos.", "Existe pelo menos um gato pardo."], "A negação de «todo» é «existe algum... não»."),
  q("estruturas", "Uma proposição equivalente a «Se chove, então a rua molha» é:", "Se a rua não molha, então não chove.", ["Se a rua molha, então chove.", "Se não chove, então a rua não molha.", "Chove e a rua não molha."], "A contrapositiva de p → q é ~q → ~p."),
  q("estruturas", "A proposição condicional «p → q» é falsa somente quando:", "p é verdadeira e q é falsa.", ["p é falsa e q é verdadeira.", "p e q são falsas.", "p e q são verdadeiras."], "O condicional só é falso no caso V → F."),
  q("estruturas", "A negação de «Maria é médica ou Paulo é engenheiro» é:", "Maria não é médica e Paulo não é engenheiro.", ["Maria não é médica ou Paulo não é engenheiro.", "Maria é médica e Paulo é engenheiro.", "Se Maria é médica, então Paulo não é engenheiro."], "De Morgan: ~(p ∨ q) = ~p ∧ ~q."),
  q("argumentacao", "Premissas: «Todos os servidores são pontuais» e «Carlos é servidor». A conclusão válida é:", "Carlos é pontual.", ["Carlos não é pontual.", "Todo pontual é servidor.", "Alguns servidores não são pontuais."], "Silogismo: se todos os servidores são pontuais e Carlos é servidor, Carlos é pontual."),
  q("argumentacao", "Premissas: «Se estudo, passo» e «Não passei». A conclusão válida é:", "Não estudei.", ["Estudei.", "Estudei, mas não passei.", "Passarei no próximo concurso."], "Modus tollens: p → q e ~q implicam ~p."),
  q("argumentacao", "Premissas: «Se João viajou, então faltou ao trabalho» e «João faltou ao trabalho». Conclusão: «João viajou». Esse argumento é:", "inválido (falácia de afirmação do consequente).", ["válido (modus ponens).", "válido (modus tollens).", "válido (silogismo hipotético)."], "Afirmar o consequente não garante o antecedente; João pode ter faltado por outro motivo."),
  q("sequencias", "Na sequência 2, 6, 12, 20, 30, ..., o próximo termo é:", "42", ["40", "44", "36"], "Diferenças 4, 6, 8, 10, 12: 30 + 12 = 42."),
  q("sequencias", "Na sequência 1, 1, 2, 3, 5, 8, ..., o próximo termo é:", "13", ["11", "12", "16"], "Fibonacci: cada termo é a soma dos dois anteriores (5 + 8 = 13)."),
];
