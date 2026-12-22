import { PALETTE, TOKENS } from './buttonTokens';

const [PLANIBU, BLUE] = PALETTE.map((p) => p.value);
// Default, hover and pressed. Each state keeps at least 4.5:1 with a white label.
const PLANIBU_STATES = [PLANIBU, '#c70046', '#a3003a'];
const DARKEN = [1, 0.85, 0.69];

/** Background of the button for a brand colour and state (0 default, 1 hover, 2 pressed). */
export function tint(color: string, state: number): string {
  if (color === PLANIBU) return PLANIBU_STATES[state];
  if (color === BLUE) return TOKENS[state].Background[2] as string;
  return (
    '#' +
    (color.slice(1).match(/../g) ?? [])
      .map((x) => Math.round(parseInt(x, 16) * DARKEN[state]).toString(16).padStart(2, '0'))
      .join('')
  );
}

/** WCAG contrast ratio of a white label on the given background. */
export function contrastOnWhite(background: string): number {
  const luminance = (background.slice(1).match(/../g) ?? []).reduce((sum, x, i) => {
    const a = parseInt(x, 16) / 255;
    return sum + [0.2126, 0.7152, 0.0722][i] * (a <= 0.04045 ? a / 12.92 : ((a + 0.055) / 1.055) ** 2.4);
  }, 0);
  return 1.05 / (0.05 + luminance);
}
