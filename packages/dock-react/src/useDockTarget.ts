/**
 * Dock-specific target bridge.
 */

import { createInteractionTargetId } from "@loop-kit/interaction-core";
import { useInteractionTarget } from "@loop-kit/interaction-react";
import type { FocusEventHandler, PointerEventHandler, RefObject } from "react";

export const useDockTarget = <TElement extends HTMLElement>({
  id,
  kind,
  parentId,
  roles,
  data,
}: {
  readonly id: string;
  readonly kind: string;
  readonly parentId?: string | undefined;
  readonly roles: ReadonlyArray<
    | "pressable"
    | "hoverable"
    | "focusable"
    | "selectable"
    | "draggable"
    | "dropzone"
    | "resize-handle"
    | "command-boundary"
  >;
  readonly data?: Readonly<Record<string, unknown>> | undefined;
}): {
  readonly ref: RefObject<TElement | null>;
  readonly onPointerDown: PointerEventHandler<TElement>;
  readonly onPointerEnter: PointerEventHandler<TElement>;
  readonly onPointerLeave: PointerEventHandler<TElement>;
  readonly onFocus: FocusEventHandler<TElement>;
  readonly onBlur: FocusEventHandler<TElement>;
  readonly "data-interaction-target-id": string;
} => {
  const target = useInteractionTarget<TElement>({
    id: createInteractionTargetId(id),
    kind,
    parentId: parentId ? createInteractionTargetId(parentId) : undefined,
    roles,
    data,
  });

  return {
    ...target,
    "data-interaction-target-id": id,
  };
};
