import { MAGMA_COMPONENTS, type MagmaComponent } from '../data'

/** The component, its neighbours in the registry and the total, for headers and pagers. */
export function getNeighbors(id: string) {
  const i = MAGMA_COMPONENTS.findIndex((c) => c.id === id)
  const current: MagmaComponent | undefined = MAGMA_COMPONENTS[i]
  return {
    current,
    previous: i > 0 ? MAGMA_COMPONENTS[i - 1] : undefined,
    next: i >= 0 && i < MAGMA_COMPONENTS.length - 1 ? MAGMA_COMPONENTS[i + 1] : undefined,
    total: MAGMA_COMPONENTS.length,
  }
}
