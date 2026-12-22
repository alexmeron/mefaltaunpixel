import { tint } from './color';
import { TYPE_VALUES, tokenSet, typeName, typeVars, type TokenKey } from './buttonTokens';
import type { ViewModel } from './views';

const dash = (name: string) => name.replaceAll('/', '-');

export function buildCss({ size, state, color, trailingIcon }: ViewModel): string {
  const set = tokenSet(size, state);
  const tokens = typeVars(size).map((t) => '--' + t.replace('/', '-'));
  const styleId = '--' + typeName(size).toLowerCase().replace(/[ /]/g, '-');
  const bound = [set.Background, set.Label, set.Height, set.Padding, set.Radius, ...(trailingIcon ? [set.Gap, set.Icon] : [])];
  const declarations = bound
    .map(([semantic, primitive, value]) => {
      const rendered = semantic === set.Background[0] ? tint(color, state) : typeof value === 'number' ? `${value}px` : value;
      return `  --${dash(primitive as string)}: ${rendered};\n  --${dash(semantic as string)}: var(--${dash(primitive as string)});`;
    })
    .join('\n');
  const bindings: Record<string, TokenKey> = {
    background: 'Background',
    color: 'Label',
    height: 'Height',
    'padding-inline': 'Padding',
    'border-radius': 'Radius',
    ...(trailingIcon ? { gap: 'Gap' } : {}),
  };
  const rules = Object.entries(bindings)
    .map(([property, key]) => `  ${property}: var(--${dash(set[key][0] as string)});`)
    .join('\n');

  return (
    ':root {\n' +
    tokens.map((t) => `  ${t}: ${TYPE_VALUES[t]};`).join('\n') +
    `\n  /* ${typeName(size)} */\n  ${styleId}: var(${tokens[2]}) var(${tokens[1]})/var(${tokens[3]}) var(${tokens[0]});\n` +
    declarations +
    '\n}\n.button {\n  font: var(' + styleId + ');\n' +
    rules +
    '\n}'
  );
}
