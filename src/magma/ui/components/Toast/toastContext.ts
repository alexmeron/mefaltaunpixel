import { Toast } from '@base-ui/react/toast'
import { createContext, useCallback, useContext } from 'react'
import { TOAST_DEFAULTS } from './Toast.defaults'
import type { MagmaToastOptions, MagmaToastProviderProps } from './MagmaToast.types'

export interface ToastData { n: number; duration: number; neutral?: boolean }
export type ToastConfig = Required<Omit<MagmaToastProviderProps, 'children' | 'motion'>>

export const ConfigContext = createContext<ToastConfig | null>(null)
let counter = 0

/** Toasts of a provider: `show` adds one, `close` dismisses it (or all, without an id). */
export function useMagmaToast() {
  const config = useContext(ConfigContext)
  const { add, close } = Toast.useToastManager<ToastData>()
  const show = useCallback((o: MagmaToastOptions) => {
    if (!config) throw new Error('useMagmaToast needs a MagmaToastProvider')
    const n = ++counter
    const id = `mg-toast-${n}`
    const undo = o.undo ?? config.undo
    const variant = o.variant ?? TOAST_DEFAULTS.variant
    add({
      id, type: variant, title: o.title, description: o.description, timeout: 0,
      data: { n, duration: o.duration ?? config.duration },
      actionProps: undo ? {
        children: config.undoLabel,
        onClick: () => {
          close(id)
          o.onUndo?.()
          const u = ++counter
          add({ id: `mg-toast-${u}`, type: 'neutral', title: config.undoneTitle, description: config.undoneDescription, timeout: 0, data: { n: u, duration: o.duration ?? config.duration, neutral: true } })
        },
      } : undefined,
    })
    return id
  }, [add, close, config])
  return { show, close }
}

