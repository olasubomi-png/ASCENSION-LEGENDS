import type { PageRequest, PlatformTarget, RuntimeContext } from '@workspace/shared-types';

export type ApiVersion = 'v1';

export interface ApiError {
  readonly code: string;
  readonly message: string;
  readonly requestId: string;
  readonly details?: Readonly<Record<string, string>>;
}

export interface ApiResponse<TData> {
  readonly data: TData;
  readonly requestId: string;
  readonly apiVersion: ApiVersion;
}

export interface ApiEndpoint<TInput, TOutput> {
  readonly method: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  readonly path: string;
  readonly supportedTargets: readonly PlatformTarget[];
  handle(input: TInput, context: RuntimeContext): Promise<ApiResponse<TOutput>>;
}

export interface CollectionEndpoint<TItem> {
  list(
    request: PageRequest,
    context: RuntimeContext,
  ): Promise<ApiResponse<{ readonly items: readonly TItem[]; readonly nextCursor?: string }>>;
}