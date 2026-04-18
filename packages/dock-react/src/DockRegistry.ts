/**
 * Config-driven dock panel registry.
 *
 * Dock state stores panel kinds, while React-side renderers map those kinds to
 * concrete UI components.
 */

import type { DockPanel } from "@loop-kit/dock";
import { createRequiredContext } from "@loop-kit/common-react";
import type { ReactNode } from "react";

export interface DockPanelRendererProps {
  readonly panel: DockPanel;
}

export type DockPanelRenderer = (props: DockPanelRendererProps) => ReactNode;
export type DockRenderRegistry = Readonly<Record<string, DockPanelRenderer>>;

export const [DockRegistryContext, useDockRegistry] =
  createRequiredContext<DockRenderRegistry>("DockRegistry");
