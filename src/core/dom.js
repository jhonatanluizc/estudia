export const qs = (selector, root = document) => root.querySelector(selector);
export const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];

const SAFE_ATTR = /^(class|id|type|value|name|for|role|href|disabled|checked|selected|min|max|step|placeholder|title|tabindex|data-[\w-]+|aria-[\w-]+)$/;

// Cria elementos sem innerHTML: o texto é sempre inserido como nó de texto.
export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs ?? {})) {
    if (value === false || value == null) continue;
    if (!SAFE_ATTR.test(key)) throw new Error(`Atributo não permitido: ${key}`);
    el.setAttribute(key, value === true ? "" : value);
  }
  append(el, children);
  return el;
}

function append(el, children) {
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
}

export function mount(root, ...children) {
  root.replaceChildren();
  append(root, children);
}

// Delegação de eventos: um listener no container para elementos [data-action].
export function delegate(root, eventName, handler) {
  const listener = (event) => {
    const target = event.target.closest?.("[data-action]");
    if (target && root.contains(target)) handler(target.dataset.action, target, event);
  };
  root.addEventListener(eventName, listener);
  return () => root.removeEventListener(eventName, listener);
}
