/**
 * Installed Runtime Architecture runtime primitives.
 *
 * This file keeps the runtime layer intentionally small:
 *
 * - A runtime owns lifecycle and a root `Run`
 * - Installers receive the runtime and may register cleanup
 * - Installed modules are tracked for debugging and orderly disposal
 *
 * This is not a dependency injection container. It is a lifecycle boundary for
 * long-lived orchestrators that need structured cleanup and installer-based
 * composition.
 */

import { ok } from "./Result.js";
import { createRun, type Run, type RunDeps } from "./Task.js";

export type RuntimeCleanup =
  | Disposable
  | AsyncDisposable
  | (() => void | Promise<void>);

export interface InstalledValue<T> {
  readonly value: T;
  readonly cleanup?: RuntimeCleanup | undefined;
}

export type InstallResult<T = void> = void | RuntimeCleanup | InstalledValue<T>;

export type Installer<TEnv, T = void> = (
  runtime: Runtime<TEnv>,
) => InstallResult<T> | Promise<InstallResult<T>>;

export interface RuntimeSnapshot {
  readonly installedCount: number;
}

export interface Runtime<TEnv> extends AsyncDisposable {
  readonly env: TEnv;
  readonly run: Run<RunDeps & TEnv>;
  readonly snapshot: () => RuntimeSnapshot;
  readonly install: <T = void>(installer: Installer<TEnv, T>) => Promise<T>;
  readonly installAll: <T extends ReadonlyArray<Installer<TEnv, any>>>(
    installers: T,
  ) => Promise<{
    [K in keyof T]: T[K] extends Installer<TEnv, infer TResult> ? TResult : never;
  }>;
}

export interface CreateRuntimeOptions<TEnv> {
  readonly run?: Run<RunDeps & TEnv> | undefined;
}

interface InstalledModule {
  readonly cleanup?: RuntimeCleanup | undefined;
}

const getInstalledValue = <T>(result: InstallResult<T>): T => {
  if (result && typeof result === "object" && "value" in result) {
    return result.value;
  }
  return undefined as T;
};

const getInstalledCleanup = <T>(
  result: InstallResult<T>,
): RuntimeCleanup | undefined => {
  if (!result) return undefined;
  if (typeof result === "function") return result;
  if (typeof result === "object") {
    if ("value" in result) return result.cleanup;
    if (Symbol.asyncDispose in result || Symbol.dispose in result) {
      return result as RuntimeCleanup;
    }
  }
  return undefined;
};

const disposeCleanup = async (cleanup: RuntimeCleanup): Promise<void> => {
  if (typeof cleanup === "function") {
    await cleanup();
    return;
  }
  if (Symbol.asyncDispose in cleanup) {
    await cleanup[Symbol.asyncDispose]();
    return;
  }
  if (Symbol.dispose in cleanup) {
    cleanup[Symbol.dispose]();
  }
};

export const installed = <T>(
  value: T,
  cleanup?: RuntimeCleanup,
): InstalledValue<T> => ({
  value,
  cleanup,
});

export const createRuntime = <TEnv>(
  env: TEnv,
  { run = createRun(env) }: CreateRuntimeOptions<TEnv> = {},
): Runtime<TEnv> => {
  const modules = new Set<InstalledModule>();

  const runtime: Runtime<TEnv> = {
    env,
    run,
    snapshot: () => ({ installedCount: modules.size }),
    install: async <T>(installer: Installer<TEnv, T>): Promise<T> => {
      const result = await installer(runtime);
      const cleanup = getInstalledCleanup(result);
      modules.add({ cleanup });
      return getInstalledValue(result);
    },
    installAll: async (installers) => {
      const values: unknown[] = [];
      for (const installer of installers) {
        values.push(await runtime.install(installer));
      }
      return values as {
        [K in keyof typeof installers]: (typeof installers)[K] extends Installer<
          TEnv,
          infer TResult
        >
          ? TResult
          : never;
      };
    },
    [Symbol.asyncDispose]: async () => {
      const installedModules = Array.from(modules).reverse();
      modules.clear();
      for (const module of installedModules) {
        if (module.cleanup) await disposeCleanup(module.cleanup);
      }
      await run[Symbol.asyncDispose]();
      ok();
    },
  };

  return runtime;
};
