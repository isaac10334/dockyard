/**
 * Top-level dock renderer.
 */

"use client";

import { useDockState } from "./useDockState.js";
import { DockModalView, DockNodeView, DockWindowView } from "./DockComponents.js";
import { DockOverlays } from "./DockOverlays.js";

export function DockRender() {
  const state = useDockState();

  return (
    <div className="relative flex h-full min-h-[60vh] flex-col overflow-hidden rounded-[2rem] border border-border/70 bg-[linear-gradient(160deg,color-mix(in_srgb,var(--card)_90%,transparent),color-mix(in_srgb,var(--background)_96%,transparent))]">
      <div className="min-h-0 flex-1 p-4">
        {state.layout.root ? (
          <DockNodeView node={state.layout.root} />
        ) : (
          <div className="grid h-full place-items-center rounded-[1.5rem] border border-dashed border-border/70 text-sm text-muted-foreground">
            Empty dock root
          </div>
        )}
      </div>
      <div className="pointer-events-none absolute inset-0">
        {state.layout.floatingWindows.map((windowNode) => (
          <DockWindowView key={windowNode.id} windowNode={windowNode} />
        ))}
      </div>
      {state.layout.modals.map((modal) => (
        <DockModalView key={modal.id} modal={modal} />
      ))}
      <DockOverlays />
    </div>
  );
}
