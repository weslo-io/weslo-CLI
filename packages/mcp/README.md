# @weslo/mcp

The [Model Context Protocol](https://modelcontextprotocol.io) server that puts an AI coding agent
on a [Weslo](https://github.com/weslo-io/weslo-CLI) board, as a member of its own marked
`(agent)`.

You usually run it through the CLI:

```sh
weslo token create claude-agent --agent claude     # a board owner issues the agent a token
claude mcp add weslo -e WESLO_TOKEN=yz_… -- weslo mcp --board payments-api
```

The agent can list, show, create and move cards, comment on them, and tick checklists. Two
things are off unless you turn them on:
- `--allow-git` lets it claim a card, which creates and checks out the card's branch;
- `--allow-destructive` lets it delete cards. This also needs the token to allow it, and the
  server enforces that.

Every tool call is written as a JSON line to an audit log on stderr.

To embed it instead, `createWesloMcpServer(options)` returns the server, and
`serveStdio(options)` runs it over stdio.

The guide is [docs/agents.md](https://github.com/weslo-io/weslo-CLI/blob/main/docs/agents.md).

MIT licensed. © 2026 Adarsh & Apurv Choudhary.
