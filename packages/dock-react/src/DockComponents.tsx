/**
 * Presentational dock components.
 *
 * This file keeps the visible dock composition readable near the top of the
 * package rather than scattering it across deep internal folders.
 */

"use client";

import type {
  DockDropSide,
  DockLayoutNode,
  DockModalNode,
  DockPanel,
  DockSplitNode,
  DockTabGroupNode,
  DockWindowNode,
} from "@loop-kit/dock";
import type { ReactNode } from "react";
import { useDockRegistry } from "./DockRegistry.js";
import { useDockState } from "./useDockState.js";
import { useDockTarget } from "./useDockTarget.js";
import { useDockContext } from "./useDockService.js";

const dropSides: ReadonlyArray<DockDropSide> = [
  "left",
  "right",
  "top",
  "bottom",
  "center",
];

export function DockNodeView({ node }: { readonly node: DockLayoutNode }) {
  return node.type === "DockTabGroup" ? (
    <DockTabGroupView group={node} />
  ) : (
    <DockSplitView split={node} />
  );
}

function DockSplitView({ split }: { readonly split: DockSplitNode }) {
  const axisClass =
    split.axis === "horizontal" ? "grid-cols-[minmax(0,1fr)_10px_minmax(0,1fr)]" : "grid-rows-[minmax(0,1fr)_10px_minmax(0,1fr)]";

  return (
    <div className={`grid h-full min-h-0 gap-2 ${axisClass}`}>
      <div
        className="min-h-0"
        style={{
          flexBasis: `${split.ratio * 100}%`,
        }}
      >
        <DockNodeView node={split.leading} />
      </div>
      <DockResizeHandle split={split} />
      <div className="min-h-0">
        <DockNodeView node={split.trailing} />
      </div>
    </div>
  );
}

function DockResizeHandle({ split }: { readonly split: DockSplitNode }) {
  const target = useDockTarget<HTMLDivElement>({
    id: `dock-resize:${split.id}`,
    kind: "DockResizeHandle",
    roles: ["draggable", "resize-handle"],
    data: {
      splitId: split.id,
      axis: split.axis,
    },
  });

  return (
    <div
      {...target}
      className="rounded-full bg-border/80 transition hover:bg-primary/40"
    />
  );
}

function DockTabGroupView({ group }: { readonly group: DockTabGroupNode }) {
  const state = useDockState();
  const registry = useDockRegistry();
  const panels = group.panelIds
    .map((panelId) => state.panels.find((panel) => panel.id === panelId))
    .filter((panel): panel is DockPanel => panel != null);
  const activePanel =
    panels.find((panel) => panel.id === group.activePanelId) ?? panels[0];
  const renderPanel = activePanel ? registry[activePanel.kind] : undefined;

  return (
    <div className="relative flex h-full min-h-0 flex-col rounded-[1.5rem] border border-border/70 bg-card/90">
      <div className="flex flex-wrap gap-2 border-b border-border/70 p-3">
        {panels.map((panel) => (
          <DockTab key={panel.id} group={group} panel={panel} active={panel.id === activePanel?.id} />
        ))}
      </div>
      <DockDropzones group={group} />
      <div className="min-h-0 flex-1 overflow-auto p-4">
        {activePanel ? (
          <DockPanelBody panel={activePanel}>
            {renderPanel ? renderPanel({ panel: activePanel }) : null}
          </DockPanelBody>
        ) : (
          <div className="rounded-2xl border border-dashed border-border/70 p-6 text-sm text-muted-foreground">
            Empty tab group
          </div>
        )}
      </div>
    </div>
  );
}

function DockTab({
  group,
  panel,
  active,
}: {
  readonly group: DockTabGroupNode;
  readonly panel: DockPanel;
  readonly active: boolean;
}) {
  const target = useDockTarget<HTMLButtonElement>({
    id: `dock-tab:${panel.id}`,
    parentId: `dock-group:${group.id}`,
    kind: "DockTab",
    roles: ["pressable", "draggable", "focusable"],
    data: {
      panelId: panel.id,
      groupId: group.id,
    },
  });

  return (
    <button
      type="button"
      {...target}
      className={`rounded-2xl px-3 py-2 text-sm transition ${
        active
          ? "bg-background font-semibold text-foreground"
          : "bg-transparent text-muted-foreground hover:bg-background/70 hover:text-foreground"
      }`}
    >
      {panel.title}
    </button>
  );
}

function DockPanelBody({
  panel,
  children,
}: {
  readonly panel: DockPanel;
  readonly children: ReactNode;
}) {
  const target = useDockTarget<HTMLDivElement>({
    id: `dock-panel:${panel.id}`,
    kind: "DockPanelBody",
    roles: ["pressable", "focusable"],
    data: { panelId: panel.id },
  });

  return (
    <div {...target} className="h-full min-h-[18rem] rounded-[1.25rem] bg-background/80 p-4">
      {children}
    </div>
  );
}

function DockDropzones({ group }: { readonly group: DockTabGroupNode }) {
  return (
    <>
      {dropSides.map((side) => (
        <DockDropzone key={side} groupId={group.id} side={side} />
      ))}
    </>
  );
}

function DockDropzone({
  groupId,
  side,
}: {
  readonly groupId: DockTabGroupNode["id"];
  readonly side: DockDropSide;
}) {
  const target = useDockTarget<HTMLDivElement>({
    id: `dock-dropzone:${groupId}:${side}`,
    parentId: `dock-group:${groupId}`,
    kind: "DockDropzone",
    roles: ["dropzone"],
    data: { groupId, side },
  });

  const sideClass: Record<DockDropSide, string> = {
    left: "absolute inset-y-8 left-2 w-3",
    right: "absolute inset-y-8 right-2 w-3",
    top: "absolute inset-x-8 top-2 h-3",
    bottom: "absolute inset-x-8 bottom-2 h-3",
    center: "absolute inset-[28%] rounded-[1.5rem]",
  };

  return (
    <div
      {...target}
      className={`${sideClass[side]} pointer-events-auto rounded-full border border-dashed border-transparent transition hover:border-primary/60 hover:bg-primary/10`}
    />
  );
}

export function DockWindowView({ windowNode }: { readonly windowNode: DockWindowNode }) {
  const titleTarget = useDockTarget<HTMLDivElement>({
    id: `dock-window:${windowNode.id}`,
    kind: "DockWindowTitlebar",
    roles: ["pressable", "focusable"],
    data: { windowId: windowNode.id },
  });

  return (
    <div
      className={`pointer-events-auto absolute rounded-[1.75rem] border border-border/70 bg-card/95 shadow-2xl ${
        windowNode.active ? "ring-2 ring-primary/30" : ""
      }`}
      style={{
        left: windowNode.frame.x,
        top: windowNode.frame.y,
        width: windowNode.frame.width,
        height: windowNode.frame.height,
      }}
    >
      <div
        {...titleTarget}
        className="flex items-center justify-between rounded-t-[1.75rem] border-b border-border/70 px-4 py-3"
      >
        <div className="text-sm font-semibold">{windowNode.title}</div>
        <div className="text-xs text-muted-foreground">floating</div>
      </div>
      <div className="h-[calc(100%-3.25rem)] p-3">
        <DockNodeView node={windowNode.root} />
      </div>
    </div>
  );
}

export function DockModalView({ modal }: { readonly modal: DockModalNode }) {
  const { service } = useDockContext();
  const boundary = useDockTarget<HTMLDivElement>({
    id: `dock-modal:${modal.id}`,
    kind: "DockModalBoundary",
    roles: ["command-boundary"],
    data: { modalId: modal.id },
  });

  if (!modal.open) return null;

  return (
    <div className="absolute inset-0 z-30 grid place-items-center bg-background/55 backdrop-blur-sm">
      <div {...boundary} className="w-[min(56rem,92vw)] rounded-[2rem] border border-border/70 bg-card p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold">{modal.title}</p>
            <p className="text-xs text-muted-foreground">modal shell</p>
          </div>
          <button
            type="button"
            className="rounded-full border border-border/70 px-3 py-1 text-sm"
            onClick={() => service.closeModal(modal.id)}
          >
            Close
          </button>
        </div>
        <div className="min-h-[18rem]">
          <DockNodeView node={modal.root} />
        </div>
      </div>
    </div>
  );
}
