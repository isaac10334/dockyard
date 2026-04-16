export interface LoomExperiment {
  name: string
  description: string
}

export function createLoomExperiment(name: string, description: string): LoomExperiment {
  return { name, description }
}
