# @weslo/cli

**A real-time, Git-aware kanban board for your team, in your terminal.**

This is the `weslo` program (`wl` for short). The unscoped [`weslo`](https://www.npmjs.com/package/weslo)
package is the same thing under a shorter name.

```sh
npm install -g @weslo/cli     # or: npx weslo@latest …
```

It needs Node 22 or later, git, and a Weslo server. `weslo serve` runs one on your machine, and
the CLI looks there by default. For a team, point everyone at a shared server with
`WESLO_SERVER`; the [self-hosting guide](https://github.com/weslo-io/weslo-CLI/blob/main/docs/self-hosting.md)
takes two minutes.

```sh
weslo init                    # in a git repository: sign in, create a board, install hooks
weslo add "Fix GitHub OAuth"
weslo claim 1                 # assign yourself, create and check out task/1-fix-github-oauth
weslo                         # the live board; ? shows the keys
```

Every command takes `--json` and prints exactly one JSON document, and exit codes are stable, so
weslo composes with scripts and pipes.

- [Command reference](https://github.com/weslo-io/weslo-CLI/blob/main/docs/commands.md)
- [Keys in the board](https://github.com/weslo-io/weslo-CLI/blob/main/docs/keybindings.md)
- [FAQ](https://github.com/weslo-io/weslo-CLI/blob/main/docs/faq.md)
- [Privacy](https://github.com/weslo-io/weslo-CLI/blob/main/docs/privacy.md): no repository
  code ever leaves your machine.

MIT licensed. © 2026 Adarsh & Apurv Choudhary.
