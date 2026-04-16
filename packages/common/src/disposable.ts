export interface Disposable {
  dispose(): void
}

export function withDisposable<T extends Disposable, R>(value: T, fn: (value: T) => R): R {
  try {
    return fn(value)
  } finally {
    value.dispose()
  }
}
