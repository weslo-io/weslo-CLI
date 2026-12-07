# @weslo/sdk

The typed client for a [Weslo](https://github.com/weslo-io/weslo-CLI) board. The `weslo`
CLI, its board and its MCP server are all built on it. So can a CI job, an editor extension or a
dashboard be.

```sh
npm install @weslo/sdk
```

```ts
import { Weslo } from '@weslo/sdk/node'

const board = await Weslo.connect('payments-api', {
  baseUrl: 'https://weslo.example.com/v1', // default: http://localhost:8787/v1 (`weslo serve`)
})
board.on('change', (state) => console.log(Object.keys(state.cards).length, 'cards'))

const card = await board.cards.create({ title: 'Fix GitHub OAuth' })
await board.cards.move(card.number, 'doing')
await board.close()
```

- **Live.** `board.state` stays current as anyone changes the board, and `on('change')`,
  `on('presence')` and the other events say when.
- **Typed.** Requests and responses are validated against the same schemas the server uses.
  Errors are classes with a stable `code` (`NotFoundError`, `ConflictError` and so on).
- **Safe to retry.** Every write carries an idempotency key.
- **Anywhere.** `@weslo/sdk` runs wherever `fetch` and `WebSocket` exist, browsers included.
  `@weslo/sdk/node` also finds the signed-in token: `WESLO_TOKEN`, then the OS keychain, then
  `~/.weslo/credentials`.
- **Both module systems.** ESM and CommonJS, with types for each.

The full reference is [docs/sdk.md](https://github.com/weslo-io/weslo-CLI/blob/main/docs/sdk.md).

MIT licensed. © 2026 Adarsh & Apurv Choudhary.
