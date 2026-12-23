import { useSyncExternalStore, type ComponentProps } from 'react';

const NAME = 'pixel';
const DOMAIN = 'mefaltaunpixel.es';
const subscribe = () => () => {};

/** Mail link that keeps the address out of the prerendered HTML, away from scrapers. Without children it shows the address. */
export const EmailLink = ({ children, ...props }: ComponentProps<'a'>) => {
  const inBrowser = useSyncExternalStore(subscribe, () => true, () => false);
  const address = inBrowser ? `${NAME}@${DOMAIN}` : `${NAME} [at] ${DOMAIN}`;
  return (
    <a {...props} href={inBrowser ? `mailto:${address}` : undefined}>
      {children ?? address}
    </a>
  );
};
