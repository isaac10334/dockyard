/**
 * Strict dock service access hook.
 */

import { createRequiredContext } from "@loop-kit/common-react";
import type { DockRuntime, DockService } from "@loop-kit/dock";

export interface DockContextValue {
  readonly service: DockService;
  readonly runtime: DockRuntime;
}

export const [DockContext, useDockContext] =
  createRequiredContext<DockContextValue>("Dock");

export const useDockService = (): DockService => useDockContext().service;
