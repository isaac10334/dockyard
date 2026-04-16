export type Brand<T, B extends string> = T & { readonly __brand: B }

export function brandId<B extends string>(value: string): Brand<string, B> {
  return value as Brand<string, B>
}
