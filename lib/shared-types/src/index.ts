/** Stable identifiers and runtime contracts shared by every client and service. */

export type Brand<TValue, TBrand extends string> = TValue & {
  readonly __brand: TBrand;
};

export type UserId = Brand<string, 'UserId'>;
export type CharacterId = Brand<string, 'CharacterId'>;
export type AssetId = Brand<string, 'AssetId'>;
export type BattleId = Brand<string, 'BattleId'>;
export type RequestId = Brand<string, 'RequestId'>;

export type PlatformTarget =
  | 'discord-bot'
  | 'discord-activity'
  | 'web'
  | 'mobile';

export interface RuntimeContext {
  readonly platform: PlatformTarget;
  readonly requestId: RequestId;
  readonly userId?: UserId;
  readonly locale?: string;
  readonly appVersion?: string;
}

export interface PageRequest {
  readonly cursor?: string;
  readonly limit?: number;
}

export interface Page<TItem> {
  readonly items: readonly TItem[];
  readonly nextCursor?: string;
}

export interface ServiceHealth {
  readonly service: string;
  readonly status: 'healthy' | 'degraded' | 'unavailable';
  readonly checkedAt: string;
  readonly details?: Readonly<Record<string, string>>;
}