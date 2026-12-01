// Split Arabic text into runs so Latin phrases inside it (journal titles, English code-system
// names) can be isolated with <bdi dir="ltr">. Without the isolate, a wrapped line can mirror the
// parentheses around an English name or move an Arabic comma to the wrong side of it.
// A run starts and ends with a Latin letter or digit, may contain spaces and light punctuation,
// and takes the parentheses around it when it fills them, e.g. "(Adjudication Reason)".
export interface Run { text: string; ltr: boolean }
const LATIN = /\(?[A-Za-z][A-Za-z0-9&'’.\-/:+ ]*[A-Za-z0-9.)]\)?|\([A-Za-z]\)|[A-Za-z]/g;
export function runs(text: string): Run[] {
  if (!/[؀-ۿ]/.test(text) || !/[A-Za-z]/.test(text)) return [{ text, ltr: false }];
  const out: Run[] = [];
  let last = 0;
  for (const m of text.matchAll(LATIN)) {
    let t = m[0];
    let start = m.index ?? 0;
    // keep a parenthesis only when it is balanced inside the run
    const opens = (t.match(/\(/g) || []).length, closes = (t.match(/\)/g) || []).length;
    if (opens !== closes) {
      if (t.startsWith('(') && opens > closes) { t = t.slice(1); start += 1; }
      else if (t.endsWith(')') && closes > opens) { t = t.slice(0, -1); }
    }
    t = t.replace(/\s+$/, '');
    if (!t) continue;
    if (start > last) out.push({ text: text.slice(last, start), ltr: false });
    out.push({ text: t, ltr: true });
    last = start + t.length;
  }
  if (last < text.length) out.push({ text: text.slice(last), ltr: false });
  return out;
}
