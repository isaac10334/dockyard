import type { DockNode } from "./node"
import type { DockState } from "./state"

export interface DockCommand {
  type: "register-node"
  node: DockNode
}

export function applyDockCommand(state: DockState, command: DockCommand): DockState {
  return {
    ...state,
    history: [...state.history, command],
  }
}
