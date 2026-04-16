import { brandId } from "@dockyard/common"
import type { DockCommand } from "./command"
import type { DockLayout } from "./layout"

export type DockStateId = ReturnType<typeof createDockStateId>

export interface DockState {
  id: DockStateId
  layout: DockLayout
  history: readonly DockCommand[]
}

export function createDockStateId(value: string) {
  return brandId<"DockStateId">(value)
}

export function createDockState(layout: DockLayout): DockState {
  return {
    id: createDockStateId("dock-state"),
    layout,
    history: [],
  }
}
