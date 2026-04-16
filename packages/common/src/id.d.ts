export type Brand<T, B extends string> = T & {
  readonly __brand: B
}
export declare function brandId<B extends string>(value: string): Brand<string, B>
//# sourceMappingURL=id.d.ts.map
