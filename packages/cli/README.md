# @weslo/cli

**A real-time, Git-aware kanban board for your team, in your terminal.**

[![npm](https://img.shields.io/npm/v/@weslo/cli?color=50c878)](https://www.npmjs.com/package/@weslo/cli)
[![node](https://img.shields.io/node/v/@weslo/cli)](https://nodejs.org)
[![license](https://img.shields.io/npm/l/@weslo/cli)](https://github.com/weslo-io/weslo-CLI/blob/main/LICENSE)

<p align="center">
  <img src="https://cdn.jsdelivr.net/gh/weslo-io/weslo-CLI@main/docs/demo.svg" alt="The weslo board in a terminal: a teammate's card move arrives live, a card opens with its branch, commits and checklist, and is moved to Review." width="100%">
</p>

Weslo is a shared board that lives where developers already work. Everyone on it sees card moves,
assignments and comments the moment they happen. Each card also knows its branch, its commits and
the line of code it's about.

- **Multiplayer.** Changes arrive live in every teammate's terminal, along with who is online and
  what they're working on.
- **Git-aware.** `weslo claim 18` assigns you the card, then creates and checks out
  `task/18-fix-github-oauth`. Your commits link themselves to the card.
- **A CLI first, then a TUI.** Every action is a one-shot command with `--json` for scripts.
  `weslo` on its own opens the interactive board.
- **Ready for agents.** AI coding agents join the board as members, through MCP.
- **Yours.** You run the server. There's no telemetry, and no repository code ever leaves your
  machine.

## Requirements

- **Node.js 22** or newer, and **git**.
- **A Weslo server.** `weslo serve` runs one on your machine (it needs Docker running, or a
  Postgres in `DATABASE_URL`). For a team, [self-host one](#bring-your-team).

## Install

```sh
npm install -g @weslo/cli    # or: npm install -g weslo, the same program under a shorter name
```

This puts `weslo` on your PATH, along with `wl`, its short alias.

To try it without installing, use `npx weslo@latest` wherever this guide says `weslo`. For daily use,
install it: the git hooks call the `weslo` on your PATH.

## Get started in five minutes

### 1. Start a server

In one terminal:

```sh
weslo serve
```

The server listens on `http://127.0.0.1:8787`. It uses the Postgres in `DATABASE_URL`, or starts its
own Postgres container if Docker is running. The CLI looks there by default, so there's nothing to
configure.

### 2. Set up a repository

In another terminal, inside any git repository:

```console
$ weslo init
✓ Git repository detected: payments-api (github.com/acme/payments-api)
✓ Signed in as @rahul
✓ Board "payments-api" created
✓ Installed git hooks (post-commit, post-checkout)
```

`init` signs you in with a device code: it prints a code and a link, you approve it in a browser
(any browser, even on another machine), and the terminal carries on. It then creates the board and
installs the git hooks.

Commit the config so teammates land on the same board:

```sh
git add .weslo .gitignore && git commit -m "Track work on Weslo"
```

### 3. Work a card

```console
$ weslo add "Fix GitHub OAuth" --label auth --priority p1    # → #1
$ weslo claim 1             # assigns you, moves it to Doing, creates and checks out task/1-fix-github-oauth
$ git commit -am "Keep state per attempt (#1)"               # the post-commit hook links it to #1
$ weslo finish 1 --push     # pre-flight checks, push the branch, move it on for review
$ weslo done 1              # once it's merged
```

A commit links to a card when its message mentions `#<number>`, or when you make it on the
card's branch.

### 4. Open the board

```sh
weslo
```

This opens the live, interactive board:

| Key | Action |
| --- | --- |
| `←` `→` `↑` `↓` or `h` `j` `k` `l` | Move around |
| `Enter` | Open a card |
| `n` | New card |
| `m` `a` `c` | Move, assign, claim |
| `/` `f` | Search, filter |
| `?` | Every key |
| `q` | Quit |

## Bring your team

`weslo serve` is for trying Weslo on your own machine. A team shares one server.

1. **Run a server.** The
   [self-hosting guide](https://github.com/weslo-io/weslo-CLI/blob/main/docs/self-hosting.md) is one
   Docker Compose file (the server plus Postgres) and takes about two minutes.
2. **Point Weslo at it** before you run `init`:

   ```sh
   export WESLO_SERVER=https://weslo.example.com/v1
   weslo init
   ```

   `init` records the server and the board in `.weslo/config.json`, so everyone who clones the
   repository uses the same ones.
3. **Invite people:**

   ```sh
   weslo invite @priya        # or an email address; --role viewer, member or owner
   weslo share                # prints the steps to send a teammate
   ```

   A teammate clones the repository, runs `weslo login`, then `weslo`.

## Everyday commands

| Command | What it does |
| --- | --- |
| `weslo` | Open the live board |
| `weslo add "<title>"` | Create a card. Options: `--assign`, `--label`, `--priority`, `--due`, `--column` |
| `weslo list --mine` | List cards. Filter by `--status`, `--assignee`, `--label`, `--stale 2d` or `--search` |
| `weslo card 12` | Everything about one card |
| `weslo move 12 review` | Move a card (the column matches by prefix) |
| `weslo claim 12` | Assign yourself, then create and check out the card's branch |
| `weslo finish 12` | Run pre-flight checks, then move the card on for review |
| `weslo comment 12 "…"` | Comment on a card (`-` reads from stdin) |
| `weslo who` | Who is online, and what they're working on |
| `weslo feed` | Stream the board's events live |
| `weslo import tasks.md` | Bring in cards from markdown, CSV or JSON (try `--dry-run` first) |
| `weslo doctor` | Check node, git, sign-in, the server, the hooks and the cache |

The [command reference](https://github.com/weslo-io/weslo-CLI/blob/main/docs/commands.md) lists
every command and flag.

## Scripts and CI

Every command takes `--json` and prints exactly one JSON document to stdout:

```sh
weslo list --mine --json | jq -r '.data[] | "#\(.number) \(.title)"'
```

Exit codes are stable: `0` success, `2` usage, `3` not signed in, `4` not found, `5` forbidden,
`6` conflict, `7` offline, `8` git precondition. For CI, create a token with
`weslo token create ci --expires 30d` and set it as `WESLO_TOKEN`.

## AI agents

An AI coding agent joins the board as a member, marked `(agent)` wherever its work shows up. Board
owners issue it a scoped token, then hand it the MCP server:

```sh
weslo token create claude-agent --agent claude      # the token is printed once
claude mcp add weslo -e WESLO_TOKEN=wl_… -- weslo mcp --board payments-api
```

The agent can list, create, move and comment on cards, and tick checklist items. Claiming (which
touches git) and deleting stay off unless you pass `--allow-git` or `--allow-destructive`. Every
call is audited. See
[Agents and MCP](https://github.com/weslo-io/weslo-CLI/blob/main/docs/agents.md).

## Good to know

- **Offline.** Changes you make offline are queued and sent when the connection returns.
  `weslo sync` sends them now and reports any conflicts.
- **Tab completion.** Add `eval "$(weslo completion zsh)"` to `~/.zshrc` (or `bash` to
  `~/.bashrc`), or `weslo completion fish | source` to your fish config.
- **Upgrading.** `weslo upgrade` uses whichever package manager installed it.
- **Something wrong?** `weslo doctor` checks everything and gives the command that fixes each
  problem. `weslo doctor --bundle` writes a redacted diagnostic file you can attach to an
  [issue](https://github.com/weslo-io/weslo-CLI/issues).
- **Privacy.** No repository code is ever sent to the server, only derived facts like branch names,
  commit counts and the commits you link. There's no telemetry. See
  [privacy](https://github.com/weslo-io/weslo-CLI/blob/main/docs/privacy.md).

## Documentation

- [Command reference](https://github.com/weslo-io/weslo-CLI/blob/main/docs/commands.md)
- [Keys in the board](https://github.com/weslo-io/weslo-CLI/blob/main/docs/keybindings.md)
- [Self-hosting](https://github.com/weslo-io/weslo-CLI/blob/main/docs/self-hosting.md)
- [Agents and MCP](https://github.com/weslo-io/weslo-CLI/blob/main/docs/agents.md)
- [SDK](https://github.com/weslo-io/weslo-CLI/blob/main/docs/sdk.md), for building your own tools
- [FAQ](https://github.com/weslo-io/weslo-CLI/blob/main/docs/faq.md)

## Packages

| Package | What it is |
| --- | --- |
| [`weslo`](https://www.npmjs.com/package/weslo) | The short name: `npx weslo`, `npm install -g weslo` |
| [`@weslo/cli`](https://www.npmjs.com/package/@weslo/cli) | The same program, under its scoped name |
| [`@weslo/sdk`](https://www.npmjs.com/package/@weslo/sdk) | A typed client for the Weslo API: HTTP, realtime and an offline queue |
| [`@weslo/mcp`](https://www.npmjs.com/package/@weslo/mcp) | The MCP server for AI agents |
| [`@weslo/server`](https://www.npmjs.com/package/@weslo/server) | The server: REST API, WebSocket gateway, Postgres |

## Authors

Weslo is built by **Adarsh** ([@jackeddisciple](https://github.com/jackeddisciple)) and **Apurv
Choudhary** ([@ApurvChoudhary18](https://github.com/ApurvChoudhary18)).

Bug reports and ideas are welcome on
[GitHub](https://github.com/weslo-io/weslo-CLI/issues).

## License

[MIT](https://github.com/weslo-io/weslo-CLI/blob/main/LICENSE) © 2026 Adarsh & Apurv Choudhary
