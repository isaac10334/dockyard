import type { DockState } from "./state"

export interface DockSerializer {
  serialize(state: DockState): string
  deserialize(payload: string): DockState
}

export function createJsonDockSerializer(): DockSerializer {
  return {
    serialize(state) {
      return JSON.stringify(state, null, 2)
    },
    deserialize(payload) {
      return JSON.parse(payload) as DockState
    },
  }
}
