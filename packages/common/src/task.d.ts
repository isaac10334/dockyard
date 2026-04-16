export interface Task<T = void> {
  readonly id: string
  readonly run: () => Promise<T>
}
export declare function defineTask<T>(id: string, run: () => Promise<T>): Task<T>
//# sourceMappingURL=task.d.ts.map
