/**
 * Public runtime environment shape.
 *
 * This allows policies to depend on stable runtime-owned services without
 * reaching into implementation details.
 */

import type { Runtime } from "@loop-kit/common";
import type { Store } from "@loop-kit/common";
import type { InteractionSignals } from "./Signals.js";
import type { InteractionState } from "./State.js";

export interface InteractionRuntimeEnv {
  readonly state: Store<InteractionState>;
  readonly signals: InteractionSignals;
}

export type InteractionRuntimeContext = Runtime<InteractionRuntimeEnv>;
