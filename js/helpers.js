
export function $(selector) {
  return document.querySelector(selector);
}
export function $$(selector) {
  return Array.from(document.querySelectorAll(selector));
}
export function fadeIn(el, ms = 300) {
  if (!el) return;
  el.style.opacity = 0;
  el.style.display = "block";
  el.style.transition = `opacity ${ms}ms`;
  requestAnimationFrame(() => (el.style.opacity = "1"));
}
export function fadeOut(el, ms = 300) {
  if (!el) return;
  el.style.opacity = 1;
  el.style.transition = `opacity ${ms}ms`;
  requestAnimationFrame(() => (el.style.opacity = "0"));
  setTimeout(() => {
    try {
      el.style.display = "none";
    } catch (e) {}
  }, ms);
}
export function setBodyOverflow(value) {
  document.body.style.overflow = value;
}
export function getInnerWidth(el) {
  return el ? el.clientWidth : 0;
}
export function setLeft(el, leftValue, ms = 0) {
  if (!el) return;
  if (ms) el.style.transition = `left ${ms}ms`;
  el.style.left = leftValue;
}

