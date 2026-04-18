/**
 * Runtime-owned visual overlays such as drag preview hints.
 */

"use client";

import { useStore } from "@loop-kit/common-react";
import { useDockContext } from "./useDockService.js";

export function DockOverlays() {
  const { runtime } = useDockContext();
  const runtimeState = useStore(runtime.state);

  if (!runtimeState.preview && !runtimeState.draggedPanelId) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20">
      {runtimeState.preview ? (
        <div className="absolute right-4 top-4 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-lg">
          Preview {runtimeState.preview.side} in {runtimeState.preview.groupId}
        </div>
      ) : null}
      {runtimeState.draggedPanelId ? (
        <div className="absolute bottom-4 right-4 rounded-full bg-secondary px-4 py-2 text-xs font-semibold text-secondary-foreground shadow-lg">
          Dragging {runtimeState.draggedPanelId}
        </div>
      ) : null}
    </div>
  );
}
