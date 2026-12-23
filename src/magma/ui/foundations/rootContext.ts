import { createContext } from 'react'

/**
 * The element portalled overlays (Dialog, Drawer, Toast) mount into, so they inherit the theme of the surrounding
 * Magma root instead of the document body. When it is null they mount into `document.body`.
 */
export const MagmaRootContext = createContext<HTMLElement | null>(null)
