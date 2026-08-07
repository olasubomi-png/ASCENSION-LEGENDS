import type { CharacterSnapshot } from '@workspace/characters';
import type { BattleId } from '@workspace/shared-types';
import type { Result, Version } from '@workspace/utilities';

/**
 * Runtime-neutral engine boundary.
 *
 * Implementations must remain pure: no Discord, HTTP, database, clock, or
 * random global state may cross this boundary. Gameplay systems can be added
 * behind this contract without coupling clients to a service.
 */
export interface EngineRequest<TInput> {
  readonly battleId: BattleId;
  readonly engineVersion: Version;
  readonly input: TInput;
}

export interface EngineResult<TOutput> {
  readonly engineVersion: Version;
  readonly output: TOutput;
  readonly replay: readonly unknown[];
}

export interface DeterministicEngine<TInput, TOutput, TError = Error> {
  simulate(
    request: EngineRequest<TInput>,
  ): Result<EngineResult<TOutput>, TError>;
}

export interface EngineParticipant {
  readonly character: CharacterSnapshot;
  readonly team: string;
}