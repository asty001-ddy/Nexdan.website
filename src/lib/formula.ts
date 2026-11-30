// Tiny arithmetic evaluator for the calculators: numbers, identifiers, + - * / and
// parentheses. No eval (the CSP forbids it). public/js/site.js has the same logic.
export function evaluate(expr: string, vars: Record<string, number>): number {
  const toks = expr.match(/[A-Za-z_][A-Za-z0-9_]*|\d+(?:\.\d+)?|[-+*/()]/g) ?? [];
  let i = 0;
  const peek = () => toks[i];
  const next = () => toks[i++];
  function primary(): number {
    const t = next();
    if (t === '(') { const v = sum(); next(); return v; }
    if (t === '-') return -primary();
    if (t && /^\d/.test(t)) return parseFloat(t);
    if (t && t in vars) return vars[t];
    return NaN;
  }
  function product(): number {
    let v = primary();
    while (peek() === '*' || peek() === '/') { const op = next(); const r = primary(); v = op === '*' ? v * r : v / r; }
    return v;
  }
  function sum(): number {
    let v = product();
    while (peek() === '+' || peek() === '-') { const op = next(); const r = product(); v = op === '+' ? v + r : v - r; }
    return v;
  }
  return sum();
}
