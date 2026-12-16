import { useEffect } from 'react';
import { Gallery } from './Gallery';
import { MagmaShell } from './MagmaShell';
import { MAGMA_COMPONENTS } from './data';

/**
 * TEMPORARY test page: the same gallery, but every card is driven into an "active" state after mount
 * (open, checked, focused, advanced…). Spinner is left alone because it is already always moving.
 * Hover and :active cannot be forced from script, so Button is not driven. Delete when the test is done.
 */
type Driver = (card: HTMLElement) => void;

const click = (el: Element | null | undefined) => (el as HTMLElement | null)?.click();
const fill = (input: HTMLInputElement, value: string) => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
};
const key = (el: Element, k: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));

const DRIVERS: Record<string, Driver> = {
  input: (c) => { const i = c.querySelector('input'); if (i) { i.focus(); fill(i, 'pixel@mefaltaunpixel.es'); } },
  checkbox: (c) => c.querySelectorAll('[role="checkbox"]').forEach((b) => { if (b.getAttribute('aria-checked') !== 'true') click(b); }),
  switch: (c) => click(c.querySelector('[role="switch"]')),
  slider: (c) => { const t = c.querySelector('[role="slider"], input[type="range"]'); if (t) { (t as HTMLElement).focus(); for (let i = 0; i < 12; i++) key(t, 'ArrowRight'); } },
  select: (c) => click(c.querySelector('[role="combobox"]')),
  tabs: (c) => click(c.querySelectorAll('[role="tab"]')[2]),
  tooltip: (c) => c.querySelector('button')?.focus(),
  calendar: (c) => click([...c.querySelectorAll('button[data-date]')].find((b) => b.textContent === '20')),
  toast: (c) => click(c.querySelector('button:not([aria-label])')),
};

export const ActivePreview = () => {
  useEffect(() => {
    const t = window.setTimeout(() => {
      const cards = document.querySelectorAll<HTMLElement>('#components article');
      MAGMA_COMPONENTS.forEach((item, i) => { if (cards[i]) DRIVERS[item.id]?.(cards[i]); });
    }, 900);
    return () => window.clearTimeout(t);
  }, []);
  return <MagmaShell><main style={{ paddingTop: 110 }}><Gallery /></main></MagmaShell>;
};
