import type { PlatformTarget } from '@workspace/shared-types';

export type UiSurface =
  | 'discord-activity'
  | 'web'
  | 'mobile'
  | 'discord-embed';

export interface UiTheme {
  readonly id: string;
  readonly version: number;
  readonly tokens: Readonly<Record<string, string | number>>;
  readonly supportedSurfaces: readonly UiSurface[];
}

export interface UiCapability {
  readonly name: string;
  readonly supportedTargets: readonly PlatformTarget[];
}

export interface UiSurfaceAdapter {
  readonly surface: UiSurface;
  readonly capabilities: readonly UiCapability[];
}