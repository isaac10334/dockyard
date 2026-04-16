export interface Disposable {
  dispose(): void
}
export declare function withDisposable<T extends Disposable, R>(value: T, fn: (value: T) => R): R
//# sourceMappingURL=disposable.d.ts.map
