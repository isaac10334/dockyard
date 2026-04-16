import { defineTask } from "@dockyard/common"
import { createDockLayout, createDockState, createJsonDockSerializer } from "@dockyard/dock-core"
import { createLoomExperiment } from "@dockyard/loom"

const layout = createDockLayout()
const state = createDockState(layout)
const serializer = createJsonDockSerializer()

export const dockDemoTask = defineTask("dock-demo.serialize", async () =>
  serializer.serialize(state)
)

export const dockDemoExperiment = createLoomExperiment(
  "dock-preview-skin",
  "Explores alternate dock presentation without affecting core boundaries."
)

export const serializedDockState = serializer.serialize(state)
