/**
 * Small convenience selectors for common dock queries.
 */

import { useDockStateSelector } from "./useDockState.js";

export const useFocusedPanelId = () =>
  useDockStateSelector((state) => state.focusedPanelId);

export const useSelectedPanelId = () =>
  useDockStateSelector((state) => state.selectedPanelId);
