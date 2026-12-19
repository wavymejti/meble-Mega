// Polska typografia: jednoliterowe spójniki i przyimki (a, i, o, u, w, z) nie zostają na końcu wiersza.
// Po buildzie wstawiamy twardą spację (U+00A0) po takim słowie, ale tylko w tekście widocznym w <body>.
// Nie ruszamy <head> (title, meta, JSON-LD), atrybutów (href, alt, aria-label…), komentarzy
// ani zawartości <script>, <style>, <pre>, <textarea>, <code> i <svg>.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const SKIP = new Set(['script', 'style', 'pre', 'textarea', 'code', 'svg']);
const ORPHAN = /(?<=^|[\s\u00a0(„"«])([aiouwzAIOUWZ])[ \t\r\n]+(?=\S)/g;

/** Wstawia twarde spacje w węzłach tekstowych <body>. Zwraca [html, liczba zmian]. */
export function twardeSpacje(html) {
  const open = html.search(/<body[\s>]/i);
  if (open < 0) return [html, 0];
  const start = html.indexOf('>', open) + 1;
  const end = html.toLowerCase().lastIndexOf('</body>');
  if (end < start) return [html, 0];

  const body = html.slice(start, end);
  let out = '';
  let count = 0;
  let i = 0;
  while (i < body.length) {
    if (body.startsWith('<!--', i)) {
      const j = body.indexOf('-->', i);
      const k = j < 0 ? body.length : j + 3;
      out += body.slice(i, k);
      i = k;
    } else if (body[i] === '<' && /[a-zA-Z/!?]/.test(body[i + 1] ?? '')) {
      // Tag: szukamy końca z uwzględnieniem cudzysłowów w atrybutach
      let j = i + 1;
      let quote = null;
      while (j < body.length) {
        const c = body[j];
        if (quote) { if (c === quote) quote = null; }
        else if (c === '"' || c === "'") quote = c;
        else if (c === '>') break;
        j++;
      }
      const tag = body.slice(i, j + 1);
      out += tag;
      i = j + 1;
      const name = /^<([a-zA-Z][\w-]*)/.exec(tag)?.[1]?.toLowerCase();
      if (name && SKIP.has(name) && !tag.endsWith('/>')) {
        const close = body.toLowerCase().indexOf(`</${name}`, i);
        const k = close < 0 ? body.length : close;
        out += body.slice(i, k);
        i = k;
      }
    } else {
      let j = body.indexOf('<', i + 1);
      if (j < 0) j = body.length;
      const text = body.slice(i, j).replace(ORPHAN, (_, letter) => { count++; return letter + '\u00a0'; });
      out += text;
      i = j;
    }
  }
  return [html.slice(0, start) + out + html.slice(end), count];
}

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

export default function twardeSpacjeIntegration() {
  return {
    name: 'twarde-spacje',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        let files = 0;
        let total = 0;
        for await (const file of htmlFiles(fileURLToPath(dir))) {
          const [html, count] = twardeSpacje(await readFile(file, 'utf8'));
          if (count) await writeFile(file, html);
          files++;
          total += count;
        }
        logger.info(`${total} twardych spacji w ${files} plikach HTML`);
      },
    },
  };
}
