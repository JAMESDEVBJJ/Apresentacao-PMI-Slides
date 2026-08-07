// Gera public/apresentacao.html — versão offline (HTML + Tailwind via CDN)
// a partir do MESMO conteúdo usado pelo app React (src/slides.js).
// Uso: node scripts/build-standalone.mjs

import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { deckTitle, slides } from '../src/slides.js'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const pad = (n) => String(n).padStart(2, '0')

function block(b) {
  switch (b.t) {
    case 'h':
      return `<h2 class="font-display text-[clamp(1.7rem,3.4vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.02em] text-paper text-balance">${esc(b.v)}</h2>`
    case 'lead':
      return `<p class="max-w-3xl text-[clamp(1.05rem,1.5vw,1.35rem)] leading-relaxed text-paper">${esc(b.v)}</p>`
    case 'p':
      return `<p class="max-w-3xl text-[15px] md:text-base leading-relaxed text-paper-dim">${esc(b.v)}</p>`
    case 'q':
      return `<p class="border-l-2 border-ochre pl-5 py-1 font-sans italic text-[clamp(1.1rem,2vw,1.6rem)] leading-snug text-paper">${esc(b.v)}</p>`
    case 'note':
      return `<p class="max-w-3xl border-t border-rule pt-4 font-mono text-[13px] leading-relaxed text-sage">${esc(b.v)}</p>`
    case 'ul':
      return `<ul class="grid gap-2 max-w-3xl">${b.v
        .map(
          (i) =>
            `<li class="flex gap-3 text-[15px] leading-relaxed text-paper"><span class="mt-[0.55em] h-px w-4 shrink-0 bg-ochre"></span><span>${esc(i)}</span></li>`,
        )
        .join('')}</ul>`
    case 'grid':
      return `<div class="flex flex-wrap gap-2">${b.v
        .map(
          (i) =>
            `<span class="rounded-full border border-rule bg-ink-raised px-4 py-2 font-mono text-[12.5px] tracking-tight text-paper transition-colors hover:border-ochre hover:text-ochre">${esc(i)}</span>`,
        )
        .join('')}</div>`
    case 'duo':
      return `<div class="grid gap-px overflow-hidden rounded-lg bg-rule md:grid-cols-2">${b.v
        .map(
          (c) =>
            `<div class="bg-ink-raised p-6"><p class="font-mono text-[12px] uppercase tracking-[0.14em] text-ochre">${esc(c.k)}</p>${
              c.d
                ? `<p class="mt-3 whitespace-pre-line text-[15px] leading-relaxed text-paper">${esc(c.d)}</p>`
                : ''
            }</div>`,
        )
        .join('')}</div>`
    case 'score':
      return `<div class="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-b border-rule pb-4"><span class="font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-semibold text-paper">${esc(b.v.name)}</span>${
        b.v.value ? `<span class="font-mono text-lg text-ochre">${esc(b.v.value)}</span>` : ''
      }${b.v.sub ? `<span class="font-mono text-[13px] text-paper-dim">${esc(b.v.sub)}</span>` : ''}</div>`
    case 'kv':
      return `<dl class="max-w-lg">${b.v
        .map(
          ([k, v]) =>
            `<div class="flex items-baseline gap-4 border-b border-rule/60 py-2.5"><dt class="font-mono text-[13px] tracking-tight text-paper-dim">${esc(k)}</dt><span class="h-px flex-1 bg-rule/60"></span><dd class="text-[15px] text-paper">${esc(v)}</dd></div>`,
        )
        .join('')}</dl>`
    case 'scale':
      return `<div class="grid max-w-md gap-1.5">${b.v
        .map(
          ([dot, stars], j) =>
            `<div class="flex items-center gap-4 rounded-md bg-ink-raised px-4 py-2" style="width:${100 - j * 11}%"><span>${esc(dot)}</span><span class="text-[15px] tracking-widest">${esc(stars)}</span></div>`,
        )
        .join('')}</div>`
    case 'timeline':
      return `<div class="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[13px]">${b.v
        .map(
          (y, j) =>
            `<span class="flex items-center gap-3"><span class="text-paper">${esc(y)}</span>${
              j < b.v.length - 1 ? '<span class="text-ochre">→</span>' : ''
            }</span>`,
        )
        .join('')}</div>`
    case 'memories':
      return `<div class="grid border-l border-rule pl-6">${b.v
        .map(
          ([year, text]) =>
            `<div class="relative py-3"><span class="absolute -left-[1.65rem] top-[1.35rem] h-1.5 w-1.5 rounded-full bg-ochre"></span><p class="font-mono text-[12px] tracking-[0.14em] text-paper-dim">${esc(year)}</p><p class="mt-1 font-sans italic text-[17px] text-paper">${esc(text)}</p></div>`,
        )
        .join('')}</div>`
    case 'phases':
      return `<div class="grid gap-px overflow-hidden rounded-lg bg-rule sm:grid-cols-2 xl:grid-cols-5">${b.v
        .map(
          (p) =>
            `<div class="flex flex-col gap-3 bg-ink-raised p-5"><p class="font-mono text-[12px] tracking-[0.14em] text-ochre">${esc(p.k)}</p><ul class="grid gap-1.5">${p.items
              .map((it) => `<li class="text-[14px] leading-snug text-paper">${esc(it)}</li>`)
              .join('')}</ul></div>`,
        )
        .join('')}</div>`
    case 'chain':
      return `<div class="grid max-w-2xl">${b.v
        .map(
          (item, j) =>
            `<div><p class="font-display text-[clamp(1rem,1.9vw,1.5rem)] text-paper" style="opacity:${(0.55 + (j / (b.v.length - 1)) * 0.45).toFixed(2)}">${esc(item)}</p>${
              j < b.v.length - 1 ? '<span class="my-1 block text-ochre">↓</span>' : ''
            }</div>`,
        )
        .join('')}</div>`
    case 'pre':
      return `<pre class="quiet-scroll overflow-x-auto rounded-lg border border-rule bg-ink-raised p-5 font-mono text-[13px] leading-relaxed text-paper">${esc(b.v)}</pre>`
    default:
      return ''
  }
}

const total = slides.length

const sections = slides
  .map(
    (s, i) => `<section data-slide="${i}" class="${i === 0 ? '' : 'hidden '}slide-rise grid content-start gap-6 pb-4">
${s.blocks.map(block).join('\n')}
</section>`,
  )
  .join('\n')

const dots = slides
  .map(
    (s, i) =>
      `<button data-dot="${i}" aria-label="Ir para o slide ${i + 1}: ${esc(s.section)}" class="dot h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre ${
        i === 0 ? 'w-7 bg-ochre' : 'w-1.5 bg-rule hover:bg-paper-dim'
      }"></button>`,
  )
  .join('')

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(deckTitle)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400;1,500&family=DM+Mono:wght@300;400;500&display=swap" rel="stylesheet" />
<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
<style type="text/tailwindcss">
  @theme {
    --font-display: 'Bricolage Grotesque', system-ui, sans-serif;
    --font-sans: 'Instrument Sans', system-ui, sans-serif;
    --font-mono: 'DM Mono', ui-monospace, monospace;
    --color-ink: #14120e;
    --color-ink-raised: #1c1913;
    --color-paper: #ece5d8;
    --color-paper-dim: #a49b8b;
    --color-rule: #3a342a;
    --color-ochre: #d8802e;
    --color-sage: #8fa38a;
  }
</style>
<style>
  html { background:#14120e; color-scheme: dark; }
  body { font-family:'Instrument Sans', system-ui, sans-serif; -webkit-font-smoothing: antialiased; }
  ::selection { background:#d8802e; color:#14120e; }
  .quiet-scroll { scrollbar-width: none; }
  .quiet-scroll::-webkit-scrollbar { width:6px; }
  .quiet-scroll::-webkit-scrollbar-thumb { background:transparent; border-radius:99px; }
  .quiet-scroll:hover { scrollbar-width: thin; scrollbar-color:#3a342a transparent; }
  .quiet-scroll:hover::-webkit-scrollbar-thumb { background:#3a342a; }
  @keyframes slide-rise { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:none; } }
  .slide-rise > * { animation: slide-rise 520ms cubic-bezier(.16,1,.3,1) both; }
  .slide-rise > *:nth-child(2) { animation-delay:60ms; }
  .slide-rise > *:nth-child(3) { animation-delay:110ms; }
  .slide-rise > *:nth-child(4) { animation-delay:155ms; }
  .slide-rise > *:nth-child(n+5) { animation-delay:195ms; }
  @media (prefers-reduced-motion: reduce) { .slide-rise > * { animation:none; } }
</style>
</head>
<body class="bg-ink text-paper">
<div class="flex min-h-screen flex-col">
  <header class="flex items-center justify-between gap-4 border-b border-rule px-6 py-4 md:px-12">
    <p class="font-display text-[15px] font-semibold tracking-tight">${esc(deckTitle)}</p>
    <p id="section" class="font-mono text-[12px] uppercase tracking-[0.16em] text-paper-dim"></p>
  </header>
  <div class="h-px w-full bg-rule"><div id="bar" class="h-px bg-ochre transition-[width] duration-500 ease-out"></div></div>

  <main class="quiet-scroll flex-1 overflow-y-auto">
    <div class="mx-auto grid w-full max-w-7xl gap-8 px-6 py-10 md:px-12 md:py-16 lg:grid-cols-[8rem_1fr] lg:gap-16">
      <aside class="flex items-start gap-4 lg:sticky lg:top-8 lg:flex-col lg:gap-6">
        <span id="num" class="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-none tabular-nums text-rule"></span>
        <span id="mark" class="text-3xl leading-none opacity-80"></span>
      </aside>
      <div id="stage">
${sections}
      </div>
    </div>
  </main>

  <footer class="border-t border-rule px-6 py-4 md:px-12">
    <div class="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-2">
        <button id="prev" class="rounded-full border border-rule px-5 py-2 font-mono text-[12px] uppercase tracking-[0.1em] transition-colors hover:border-ochre hover:text-ochre focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre disabled:cursor-not-allowed disabled:opacity-30">← Anterior</button>
        <button id="next" class="rounded-full border border-ochre bg-ochre px-5 py-2 font-mono text-[12px] uppercase tracking-[0.1em] text-ink transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-paper disabled:cursor-not-allowed disabled:opacity-30">Próximo →</button>
      </div>
      <div id="dots" class="order-3 flex flex-wrap items-center gap-1.5 md:order-2">${dots}</div>
      <p id="counter" class="order-2 font-mono text-[12px] tabular-nums text-paper-dim md:order-3"></p>
    </div>
  </footer>
</div>

<script>
  const meta = ${JSON.stringify(slides.map((s) => ({ mark: s.mark, section: s.section })))};
  const total = ${total};
  const stage = document.getElementById('stage');
  const slidesEls = [...stage.querySelectorAll('[data-slide]')];
  const dots = [...document.querySelectorAll('[data-dot]')];
  let i = 0;

  function render() {
    slidesEls.forEach((el, k) => {
      el.classList.toggle('hidden', k !== i);
      if (k === i) { el.classList.remove('slide-rise'); void el.offsetWidth; el.classList.add('slide-rise'); }
    });
    dots.forEach((d, k) => {
      d.className = 'dot h-1.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ochre ' + (k === i ? 'w-7 bg-ochre' : 'w-1.5 bg-rule hover:bg-paper-dim');
    });
    document.getElementById('num').textContent = String(i + 1).padStart(2, '0');
    document.getElementById('mark').textContent = meta[i].mark;
    document.getElementById('section').textContent = meta[i].section;
    document.getElementById('counter').textContent = String(i + 1).padStart(2, '0') + ' / ' + String(total).padStart(2, '0');
    document.getElementById('bar').style.width = ((i + 1) / total) * 100 + '%';
    document.getElementById('prev').disabled = i === 0;
    document.getElementById('next').disabled = i === total - 1;
    document.querySelector('main').scrollTo({ top: 0 });
  }
  const go = (n) => { i = Math.max(0, Math.min(total - 1, n)); render(); };
  document.getElementById('prev').onclick = () => go(i - 1);
  document.getElementById('next').onclick = () => go(i + 1);
  dots.forEach((d, k) => (d.onclick = () => go(k)));
  addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') go(i + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(i - 1);
    if (e.key === 'Home') go(0);
    if (e.key === 'End') go(total - 1);
  });
  render();
</script>
</body>
</html>
`

await mkdir(resolve(root, 'public'), { recursive: true })
await writeFile(resolve(root, 'public/apresentacao.html'), html, 'utf8')
console.log('public/apresentacao.html gerado — ' + total + ' slides')
