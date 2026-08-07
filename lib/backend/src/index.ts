import type { ApiEndpoint } from '@workspace/apis';
import type { DeterministicEngine } from '@workspace/game-engine';
import type { ServiceHealth } from '@workspace/shared-types';

export interface BackendModule {
  readonly name: string;
  readonly version: string;
  readonly health: () => Promise<ServiceHealth>;
  readonly endpoints: readonly ApiEndpoint<unknown, unknown>[];
}

export interface BackendDependencies {
  readonly engines: ReadonlyMap<string, DeterministicEngine<unknown, unknown>>;
}