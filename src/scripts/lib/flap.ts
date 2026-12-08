// Lógica pura do painel de células (sem DOM), coberta por testes em tests/unit.

/** Ordem das plaquetas, como num painel split-flap: espaço, letras, acentuadas, dígitos, sinais. */
export const CHARSET = ' ABCDEFGHIJKLMNOPQRSTUVWXYZÁÂÃÇÉÊÍÓÔÕÚ0123456789-·:./';

/** Preenche (ou corta) o texto até `cells` posições, alinhado à esquerda. */
export function padCells(text: string, cells: number): string[] {
  const chars = Array.from(text.toUpperCase());
  return Array.from({ length: cells }, (_, i) => chars[i] ?? ' ');
}

/**
 * Plaquetas que uma célula mostra ao ir de `from` até `to`, seguindo a ordem do CHARSET
 * (um painel real só gira para frente). Limita a `max` passos: pula para o destino no fim.
 */
export function flapPath(from: string, to: string, max = 8): string[] {
  if (from === to) return [];
  const size = CHARSET.length;
  const a = Math.max(0, CHARSET.indexOf(from));
  const b = CHARSET.indexOf(to);
  if (b < 0) return [to];
  const distance = (b - a + size) % size;
  const steps = Math.min(distance, max);
  const path: string[] = [];
  for (let i = 1; i < steps; i++) path.push(CHARSET.charAt((a + Math.round((distance * i) / steps)) % size));
  path.push(to);
  return path;
}

/** Maior comprimento entre as palavras: número de células do painel. */
export function cellCount(words: readonly string[]): number {
  return words.reduce((n, w) => Math.max(n, Array.from(w).length), 0);
}
