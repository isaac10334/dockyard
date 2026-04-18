/**
 * Dock state hooks.
 */

import type { DockState } from "@loop-kit/dock";
import { useStore, useStoreSelector } from "@loop-kit/common-react";
import { useDockService } from "./useDockService.js";

export const useDockState = (): DockState => {
  const service = useDockService();
  return useStore(service.state);
};

export const useDockStateSelector = <T,>(
  select: (state: DockState) => T,
): T => {
  const service = useDockService();
  return useStoreSelector(service.state, select);
};
