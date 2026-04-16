export function withDisposable(value, fn) {
  try {
    return fn(value)
  } finally {
    value.dispose()
  }
}
//# sourceMappingURL=disposable.js.map
