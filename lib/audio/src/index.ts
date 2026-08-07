import type { AssetId } from '@workspace/shared-types';

export type AudioBus = 'music' | 'ambience' | 'effects' | 'voice' | 'ui';

export interface AudioCue {
  readonly cueId: string;
  readonly assetId: AssetId;
  readonly bus: AudioBus;
  readonly volume: number;
  readonly loop: boolean;
}

export interface AudioManifest {
  readonly version: number;
  readonly cues: readonly AudioCue[];
}