// Tidies up anything a person types: a capital at the start, and 3/4 becomes ¾.
const ONE = { '1/2': '½', '1/3': '⅓', '2/3': '⅔', '1/4': '¼', '3/4': '¾', '1/5': '⅕', '2/5': '⅖', '3/5': '⅗', '4/5': '⅘', '1/6': '⅙', '5/6': '⅚', '1/8': '⅛', '3/8': '⅜', '5/8': '⅝', '7/8': '⅞' };
const UP = '⁰¹²³⁴⁵⁶⁷⁸⁹', DOWN = '₀₁₂₃₄₅₆₇₈₉', swap = (n, set) => [...n].map(d => set[d]).join('');
export const capital = s => s.replace(/^(\s*)(\p{L})/u, (m, sp, c) => sp + c.toUpperCase());
export const fractions = s => s.replace(/(?:(\d+)[ -]+)?(\d{1,2})\s?\/\s?(\d{1,2})/g, (m, whole = '', a, b, at, all) => {
  const before = all[at - 1] || '', after = all[at + m.length] || '';
  if (/[\d/]/.test(before) || /[\d/]/.test(after) || +a >= +b) return m;      // leave dates and things like 5/4 alone
  return whole + (ONE[`${+a}/${+b}`] || `${swap(a, UP)}⁄${swap(b, DOWN)}`);
});
export const tidy = s => capital(fractions(String(s ?? '').trim()));

// Capital letter as you type, fraction when you leave the box.
export function autoTidy(input) {
  input.autocapitalize = 'sentences';
  input.addEventListener('input', () => { const v = capital(input.value); if (v !== input.value) { const at = input.selectionStart; input.value = v; input.setSelectionRange(at, at); } });
  input.addEventListener('change', () => { input.value = tidy(input.value); });
}
