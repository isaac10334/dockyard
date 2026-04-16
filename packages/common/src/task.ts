export interface Task<T = void> {
  readonly id: string
  readonly run: () => Promise<T>
}

export function defineTask<T>(id: string, run: () => Promise<T>): Task<T> {
  return { id, run }
}
