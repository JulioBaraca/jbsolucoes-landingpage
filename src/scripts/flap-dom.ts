import { gsap } from 'gsap';
import { flapPath, padCells } from './lib/flap';

const NBSP = ' ';
const running = new WeakMap<HTMLElement, number>();

const read = (ch: Element) => {
  const t = ch.textContent ?? ' ';
  return t === NBSP ? ' ' : t;
};
const write = (ch: Element, c: string) => {
  ch.textContent = c === ' ' ? NBSP : c;
};

interface FlapOptions {
  /** Atraso entre uma célula e a seguinte (s). */
  stagger?: number;
  /** Duração de cada plaqueta (s). */
  step?: number;
  /** Máximo de plaquetas por célula. */
  maxSteps?: number;
  /** Sem animação: troca direta (movimento reduzido). */
  instant?: boolean;
}

/** Vira as células de `el` até mostrarem `text`. Resolve quando a última célula assenta. */
export function flapTo(el: HTMLElement, text: string, opts: FlapOptions = {}): Promise<void> {
  const { stagger = 0.035, step = 0.06, maxSteps = 7, instant = false } = opts;
  const cells = Array.from(el.querySelectorAll<HTMLElement>('.ch'));
  const target = padCells(text, cells.length);
  const token = (running.get(el) ?? 0) + 1;
  running.set(el, token);
  el.dataset['flap'] = text;

  if (instant) {
    cells.forEach((ch, i) => write(ch, target[i] ?? ' '));
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const tl = gsap.timeline({ onComplete: () => resolve() });
    cells.forEach((ch, i) => {
      const path = flapPath(read(ch), target[i] ?? ' ', maxSteps);
      path.forEach((c, k) => {
        tl.call(
          () => {
            if (running.get(el) !== token) return;
            write(ch, c);
            gsap.fromTo(ch, { scaleY: 0.12 }, { scaleY: 1, duration: step * 0.9, ease: 'power2.out', overwrite: true });
          },
          [],
          i * stagger + k * step,
        );
      });
    });
    if (tl.duration() === 0) resolve();
  });
}

/** Esvazia as células (para depois virá-las até o texto). */
export function blank(el: HTMLElement) {
  el.querySelectorAll('.ch').forEach((ch) => write(ch, ' '));
}
