/**
 * Dock provider composition root.
 *
 * The provider creates the dock service, interaction runtime, and dock runtime,
 * then exposes them through React contexts.
 */

"use client";

import {
  createDockRuntime,
  createDockService,
  type DockRuntime,
  type DockService,
  type DockState,
} from "@loop-kit/dock";
import { createInteractionRuntime } from "@loop-kit/interaction-core";
import { InteractionProvider } from "@loop-kit/interaction-react";
import { useState, type ReactNode } from "react";
import { DockRegistryContext, type DockRenderRegistry } from "./DockRegistry.js";
import { DockContext } from "./useDockService.js";

export function DockProvider({
  children,
  initialState,
  registry,
}: {
  readonly children: ReactNode;
  readonly initialState: DockState;
  readonly registry: DockRenderRegistry;
}) {
  const [service] = useState<DockService>(() => createDockService(initialState));
  const [interaction] = useState(() => createInteractionRuntime());
  const [runtime] = useState<DockRuntime>(() =>
    createDockRuntime({
      service,
      interaction,
    }),
  );

  return (
    <InteractionProvider runtime={interaction}>
      <DockContext.Provider value={{ service, runtime }}>
        <DockRegistryContext.Provider value={registry}>
          {children}
        </DockRegistryContext.Provider>
      </DockContext.Provider>
    </InteractionProvider>
  );
}
