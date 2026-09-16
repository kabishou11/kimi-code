import {
  installGlobalProxyDispatcher as v2InstallGlobalProxyDispatcher,
  rebuildGlobalProxyDispatcher as v2RebuildGlobalProxyDispatcher,
  maybeRebuildGlobalProxyDispatcherOnConnectionError as v2MaybeRebuildGlobalProxyDispatcherOnConnectionError,
  type InstallProxyDeps,
} from '@moonshot-ai/agent-core-v2/_base/utils/proxy';

type Env = Readonly<Record<string, string | undefined>>;

export function installGlobalProxyDispatcher(
  env: Env = process.env,
  deps?: InstallProxyDeps,
): boolean {
  return v2InstallGlobalProxyDispatcher(env, deps);
}

export function rebuildGlobalProxyDispatcher(
  env: Env = process.env,
  deps?: InstallProxyDeps,
): boolean {
  return v2RebuildGlobalProxyDispatcher(env, deps);
}

export function maybeRebuildGlobalProxyDispatcherOnConnectionError(
  errorKind: string,
  env: Env = process.env,
  deps?: InstallProxyDeps,
): boolean {
  return v2MaybeRebuildGlobalProxyDispatcherOnConnectionError(errorKind, env, deps);
}
