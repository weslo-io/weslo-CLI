/**
 * `@weslo/sdk/node` — the SDK plus the local credential store (SPEC.md §13.3).
 *
 * Identical to `@weslo/sdk`, except that `Weslo.connect` and `Weslo.client`
 * find a token themselves when none is passed: `WESLO_TOKEN`, then the OS
 * keychain, then `~/.weslo/credentials`.
 */
import { AuthenticationError } from '@weslo/core'
import type { Board } from './board.js'
import {
  Weslo as BaseWeslo,
  type ClientOptions,
  type ConnectOptions,
  DEFAULT_BASE_URL,
  type WesloClient,
} from './client.js'
import { type CredentialOptions, resolveToken } from './credentials.js'

export * from './credentials.js'
export * from './index.js'
export { createNodeFetch, nodeFetch } from './node-fetch.js'

export interface NodeClientOptions extends ClientOptions {
  /** Where to look for a stored token when `token` is not given. */
  readonly credentials?: CredentialOptions
}

async function withToken<T extends NodeClientOptions>(options: T): Promise<T & { token: string }> {
  if (options.token !== undefined) return { ...options, token: options.token }
  const resolved = await resolveToken(options.baseUrl ?? DEFAULT_BASE_URL, options.credentials)
  if (resolved === undefined) {
    throw new AuthenticationError('unauthenticated', 'No credentials. Run `weslo login`.')
  }
  return { ...options, token: resolved.token }
}

export const Weslo = {
  async connect(slug: string, options: ConnectOptions & NodeClientOptions = {}): Promise<Board> {
    const { credentials: _credentials, ...rest } = await withToken(options)
    return BaseWeslo.connect(slug, rest)
  },

  /** Unlike the browser entry this is async, because finding the token may read the keychain. */
  async client(options: NodeClientOptions = {}): Promise<WesloClient> {
    const { credentials: _credentials, ...rest } = await withToken(options)
    return BaseWeslo.client(rest)
  },
} as const
