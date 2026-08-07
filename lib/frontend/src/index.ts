import type { ApiEndpoint } from '@workspace/apis';
import type { AssetResolver } from '@workspace/assets';
import type { AudioManifest } from '@workspace/audio';
import type { PlatformTarget } from '@workspace/shared-types';
import type { UiSurfaceAdapter, UiTheme } from '@workspace/ui';

export interface FrontendRuntime {
  readonly target: PlatformTarget;
  readonly ui: UiSurfaceAdapter;
  readonly theme: UiTheme;
  readonly assets: AssetResolver;
  readonly audio: AudioManifest;
  readonly apiEndpoints: readonly ApiEndpoint<unknown, unknown>[];
}

/**
 * A client bootstrap contract shared by Discord Activities, web, and future
 * mobile shells. Concrete shells own rendering and navigation.
 */
export interface FrontendApplication {
  readonly id: string;
  readonly initialize: (runtime: FrontendRuntime) => Promise<void>;
  readonly dispose: () => Promise<void>;
}