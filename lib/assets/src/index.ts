import type { AssetId, PlatformTarget } from '@workspace/shared-types';

export type AssetKind =
  | 'image'
  | 'sprite'
  | 'animation'
  | 'font'
  | 'model'
  | 'document';

export interface AssetDescriptor {
  readonly id: AssetId;
  readonly kind: AssetKind;
  readonly uri: string;
  readonly contentHash: string;
  readonly mimeType: string;
  readonly byteLength: number;
  readonly supportedTargets: readonly PlatformTarget[];
}

export interface AssetResolver {
  resolve(assetId: AssetId, target: PlatformTarget): Promise<AssetDescriptor>;
}