import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { brasiliaTime } from './lib/clock';
import { CHARSET } from './lib/flap';
import { flapTo, blank } from './flap-dom';

gsap.registerPlugin(ScrollTrigger, SplitText);

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionOK = () => !reduceQuery.matches;
const headerH = () => $('[data-header]')?.offsetHeight ?? 64;

/* ——— Relógio de Brasília ——— */
function clock() {
  const el = $<HTMLTimeElement>('[data-clock]');
  if (!el) return;
  const tick = () => {
    const now = new Date();
    el.textContent = brasiliaTime(now);
    el.dateTime = now.toISOString();
    window.setTimeout(tick, 60_000 - (now.getSeconds() * 1000 + now.getMilliseconds()) + 50);
  };
  tick();
}

/* ——— Rolagem suave ——— */
let lenis: Lenis | null = null;
function smoothScroll() {
  if (!motionOK()) return;
  lenis = new Lenis({ lerp: 0.11, smoothWheel: true, wheelMultiplier: 1, anchors: false });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

function scrollToHash(hash: string) {
  const target = hash === '#topo' ? document.body : $(hash);
  if (!target) return;
  if (lenis) lenis.scrollTo(target === document.body ? 0 : target, { offset: hash === '#topo' ? 0 : -headerH() + 1 });
  else target.scrollIntoView({ behavior: motionOK() ? 'smooth' : 'auto' });
  history.replaceState(null, '', hash);
  // Leva o foco ao destino para quem navega por teclado ou leitor de tela.
  const focusable = hash === '#topo' ? $('#conteudo') : target;
  if (focusable) {
    if (!focusable.hasAttribute('tabindex')) focusable.setAttribute('tabindex', '-1');
    focusable.focus({ preventScroll: true });
  }
}

function anchors() {
  document.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href') ?? '';
    if (hash.length < 2 || hash === '#conteudo') return;
    e.preventDefault();
    closeMenu();
    scrollToHash(hash);
  });
}

/* ——— Cabeçalho: estado ao rolar e seção ativa ——— */
function header() {
  const hdr = $('[data-header]');
  const onScroll = () => hdr?.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const links = $$<HTMLAnchorElement>('[data-nav-link]');
  const map = new Map(links.map((l) => [l.getAttribute('href')?.slice(1), l]));
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        links.forEach((l) => l.removeAttribute('aria-current'));
        map.get(entry.target.id)?.setAttribute('aria-current', 'true');
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  ['sobre', 'competencias', 'produtos', 'filosofia', 'fundador', 'futuro', 'contato'].forEach((id) => {
    const s = document.getElementById(id);
    if (s) io.observe(s);
  });
}

/* ——— Menu móvel ——— */
let closeMenu = () => {};
function menu() {
  const btn = $<HTMLButtonElement>('[data-menu-toggle]');
  const sheet = $('[data-menu]');
  const label = $('[data-menu-label]');
  if (!btn || !sheet) return;
  const set = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    sheet.hidden = !open;
    if (label) label.textContent = open ? 'Fechar menu' : 'Abrir menu';
    document.documentElement.classList.toggle('menu-open', open);
    if (open) {
      lenis?.stop();
      $<HTMLAnchorElement>('a', sheet)?.focus();
    } else {
      lenis?.start();
    }
  };
  closeMenu = () => {
    if (btn.getAttribute('aria-expanded') === 'true') set(false);
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
      set(false);
      btn.focus();
    }
  });
  window.matchMedia('(min-width: 761px)').addEventListener('change', (e) => e.matches && closeMenu());
}

/* ——— Abertura: o título vira as palavras e o quadro acende ——— */
function hero() {
  const flap = $('#hero-flap');
  const rows = $$('[data-board-row] .flap');
  if (!flap) return;
  const words = (flap.dataset['words'] ?? '').split('|').filter(Boolean);
  const final = words.at(-1) ?? flap.dataset['flap'] ?? '';

  if (!motionOK()) return;

  rows.forEach((r) => blank(r));
  let playing = false;
  const cycle = async () => {
    if (playing) return;
    playing = true;
    for (const w of words) {
      await flapTo(flap, w, { stagger: 0.03, step: 0.045, maxSteps: 6 });
      if (w !== final) await new Promise((r) => setTimeout(r, 420));
    }
    playing = false;
  };

  gsap.delayedCall(0.2, cycle);
  rows.forEach((r, i) => gsap.delayedCall(0.9 + i * 0.22, () => flapTo(r, r.dataset['flap'] ?? '', { stagger: 0.03 })));

  ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', onEnterBack: cycle });
  flap.closest('h1')?.addEventListener('pointerenter', cycle);
}

/* ——— Sobre: a declaração acende palavra a palavra com a rolagem ——— */
function about() {
  const words = $$('[data-scrub-words] .w');
  if (words.length) {
    gsap.to(words, {
      color: '#ffffff',
      ease: 'none',
      stagger: 0.12,
      scrollTrigger: { trigger: '[data-scrub-words]', start: 'top 82%', end: 'bottom 48%', scrub: 0.4 },
    });
  }
  const tracks = $$('[data-strip-track]');
  if (tracks.length) {
    gsap.fromTo(
      tracks,
      { xPercent: 0 },
      {
        xPercent: -60,
        ease: 'none',
        scrollTrigger: { trigger: '[data-strip]', start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      },
    );
  }
}

/* ——— Competências: o painel fixo mostra o código da linha ativa ——— */
function capabilities() {
  const flap = $('#caps-flap');
  const index = $('[data-caps-index]');
  const items = $$('.cap');
  if (!items.length) return;
  items[0]?.classList.add('is-active');
  items.forEach((item) => {
    ScrollTrigger.create({
      trigger: item,
      start: 'top 58%',
      end: 'bottom 58%',
      onToggle: (self) => {
        if (!self.isActive) return;
        items.forEach((i) => i.classList.toggle('is-active', i === item));
        if (flap) flapTo(flap, item.dataset['cap'] ?? '', { stagger: 0.03, step: 0.05 });
        if (index) index.textContent = item.dataset['index'] ?? '';
      },
    });
  });
}

/* ——— Produtos: trilho horizontal do CaderLink (desktop) ——— */
function products(mm: gsap.MatchMedia) {
  const cl = $('[data-cl]');
  const track = $('[data-cl-track]');
  if (!cl || !track) return;

  mm.add('(min-width: 1024px) and (min-height: 620px)', () => {
    cl.classList.add('is-horizontal');
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: cl,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
      },
    });
    // Cada tela cresce levemente ao entrar no centro do trilho.
    $$('.cl-shot img', track).forEach((img) => {
      gsap.fromTo(
        img,
        { scale: 0.9, rotate: -1.5 },
        {
          scale: 1,
          rotate: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: img,
            containerAnimation: tween,
            start: 'left 95%',
            end: 'center 60%',
            scrub: true,
          },
        },
      );
    });
    return () => cl.classList.remove('is-horizontal');
  });

  mm.add('(max-width: 1023px), (max-height: 619px)', () => {
    $$('.cl-shot img', track).forEach((img) => {
      gsap.fromTo(
        img,
        { clipPath: 'inset(18% 0% 0% 0%)', y: 40 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          duration: 1.1,
          ease: 'expo.out',
          scrollTrigger: { trigger: img, start: 'top 88%', once: true },
        },
      );
    });
  });

  const lz = $('.lz-flap');
  if (lz) {
    blank(lz);
    ScrollTrigger.create({
      trigger: lz,
      start: 'top 85%',
      onEnter: () => flapTo(lz, 'LIGANZA', { stagger: 0.06, step: 0.06, maxSteps: 10 }),
    });
  }
}

/* ——— Filosofia: campo azul que se abre e quatro princípios em sequência ——— */
function philosophy(mm: gsap.MatchMedia) {
  const section = $('[data-philo]');
  const flap = $('#philo-flap');
  const items = $$('[data-philo-item]');
  const dots = $$('[data-philo-dot]');
  if (!section || !items.length) return;

  gsap.fromTo(
    section,
    { clipPath: 'inset(7% 4% 0% 4% round 2px)' },
    {
      clipPath: 'inset(0% 0% 0% 0% round 0px)',
      ease: 'none',
      scrollTrigger: { trigger: section, start: 'top bottom', end: 'top 20%', scrub: true },
    },
  );

  mm.add('(min-width: 900px) and (min-height: 600px)', () => {
    section.classList.add('is-pinned');
    let current = -1;
    const activate = (i: number) => {
      if (i === current) return;
      current = i;
      items.forEach((el, k) => el.classList.toggle('is-active', k === i));
      dots.forEach((d, k) => d.classList.toggle('is-on', k <= i));
      if (flap) flapTo(flap, items[i]?.dataset['key'] ?? '', { stagger: 0.03, step: 0.05 });
    };
    activate(0);
    gsap.set(items, { transition: 'clip-path 0.8s cubic-bezier(0.16, 1, 0.3, 1)' });
    ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${window.innerHeight * 2.6}`,
      pin: true,
      anticipatePin: 1,
      onUpdate: (self) => activate(Math.min(items.length - 1, Math.floor(self.progress * items.length))),
    });
    return () => {
      section.classList.remove('is-pinned');
      gsap.set(items, { clearProps: 'transition' });
      items.forEach((el) => el.classList.remove('is-active'));
    };
  });
}

/* ——— Fundador: a foto se revela de baixo para cima e desliza dentro da moldura ——— */
function founder() {
  const frame = $('.founder-frame');
  const img = $('[data-founder-photo] img');
  if (frame) {
    gsap.fromTo(
      frame,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1.4,
        ease: 'expo.out',
        scrollTrigger: { trigger: frame, start: 'top 80%', once: true },
      },
    );
  }
  if (img) {
    gsap.fromTo(
      img,
      { yPercent: -8 },
      { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '#fundador', start: 'top bottom', end: 'bottom top', scrub: true } },
    );
  }
}

/* ——— Futuro: a frase corre de lado; as linhas se desenham da esquerda ——— */
function future() {
  const line = $('[data-future-line]');
  if (line) {
    gsap.fromTo(
      line,
      { xPercent: 2 },
      {
        xPercent: -38,
        ease: 'none',
        scrollTrigger: { trigger: '#futuro', start: 'top bottom', end: 'bottom top', scrub: 0.5 },
      },
    );
  }
  const rows = $$('[data-future-row]');
  const firstRow = rows[0];
  if (firstRow) {
    gsap.fromTo(
      rows,
      { clipPath: 'inset(0% 100% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: firstRow, start: 'top 85%', once: true },
      },
    );
  }
}

/* ——— Títulos que sobem de dentro de uma máscara ——— */
function titles() {
  $$('.products-head h2, .contact-title').forEach((title) => {
    const split = SplitText.create(title, { type: 'words,chars', mask: 'chars', aria: 'auto' });
    gsap.from(split.chars, {
      yPercent: 105,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.025,
      scrollTrigger: { trigger: title, start: 'top 85%', once: true },
    });
  });
}

/* ——— Contato: o e-mail embaralha e se reorganiza no hover ——— */
function contactMail() {
  const link = $<HTMLAnchorElement>('[data-contact-mail]');
  const text = $('.contact-mail-text', link ?? document);
  if (!link || !text) return;
  const original = text.textContent ?? '';
  link.setAttribute('aria-label', `Enviar e-mail para ${original}`);
  const pool = CHARSET.replace(/[\s·:./-]/g, '').toLowerCase();
  let frame = 0;
  let raf = 0;
  const run = () => {
    cancelAnimationFrame(raf);
    frame = 0;
    const total = original.length;
    const loop = () => {
      frame++;
      const settled = Math.floor(frame / 1.4);
      text.textContent = Array.from(original)
        .map((c, i) => (i < settled || c === '@' || c === '.' ? c : pool.charAt(Math.floor(Math.random() * pool.length))))
        .join('');
      if (settled < total) raf = requestAnimationFrame(loop);
      else text.textContent = original;
    };
    raf = requestAnimationFrame(loop);
  };
  link.addEventListener('pointerenter', run);
  link.addEventListener('focus', run);
}

/* ——— Rodapé: a assinatura vira ao chegar ——— */
function footer() {
  const sign = $('#ftr-flap');
  if (!sign) return;
  blank(sign);
  ScrollTrigger.create({
    trigger: sign,
    start: 'top 92%',
    onEnter: () => flapTo(sign, sign.dataset['flap'] ?? '', { stagger: 0.05, step: 0.055, maxSteps: 9 }),
    onLeaveBack: () => blank(sign),
  });
}

/* ——— Inicialização ——— */
clock();
header();
menu();
anchors();

if (motionOK()) {
  document.documentElement.classList.add('js-motion');
  smoothScroll();
  const mm = gsap.matchMedia();
  hero();
  about();
  capabilities();
  products(mm);
  philosophy(mm);
  founder();
  future();
  titles();
  contactMail();
  footer();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
  window.addEventListener('load', () => ScrollTrigger.refresh());
}

// Mudou a preferência de movimento com a página aberta: recarrega no modo certo.
reduceQuery.addEventListener('change', () => window.location.reload());

// Retorno à página com âncora (ex.: /#contato).
if (location.hash.length > 1) {
  window.addEventListener('load', () => setTimeout(() => scrollToHash(location.hash), 60));
}
