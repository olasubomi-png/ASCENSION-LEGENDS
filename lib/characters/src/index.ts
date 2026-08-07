import type { CharacterId, UserId } from '@workspace/shared-types';

export type CharacterLifecycle = 'draft' | 'active' | 'archived';

export interface CharacterSnapshot {
  readonly id: CharacterId;
  readonly ownerId: UserId;
  readonly definitionId: string;
  readonly displayName: string;
  readonly lifecycle: CharacterLifecycle;
  readonly schemaVersion: number;
  readonly attributes: Readonly<Record<string, number>>;
}

export interface CharacterDefinition {
  readonly id: string;
  readonly version: number;
  readonly displayNameKey: string;
  readonly metadata: Readonly<Record<string, string>>;
}

export interface CharacterCatalog {
  getDefinition(definitionId: string, version?: number): Promise<CharacterDefinition | undefined>;
}