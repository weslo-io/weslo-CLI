# FAQ

**What do I need?**
Node 22 or newer, and git. `npx weslo@latest` runs it without installing anything. To install
it, use `npm install -g weslo` (or `@weslo/cli`, the same program), which puts `weslo` and `wl`
on your PATH.

**How do I try it without a server?**
Run `weslo serve`. It starts the server on this machine, on port 8787:
- With `DATABASE_URL` set, it uses that Postgres.
- Otherwise, if Docker is running, it starts a Postgres container for itself
  (`weslo-serve-postgres`).

The CLI looks there by default, so nothing else needs setting. For a team, [self-host](self-hosting.md)
it properly, and point everyone at it with `WESLO_SERVER`. `weslo init` records the server in `.weslo/config.json` for everyone who clones the
repository.

**How does signing in work?**
`weslo login` (or `init`) prints a code and a link to the server's sign-in page. Open the link
anywhere, even on another computer, which is why it works over SSH. The terminal finishes on its
own once you approve the code.
- **With GitHub sign-in** on the server, you sign in with GitHub, and your handle is your GitHub
  username.
- **Without it,** you type the code and the handle you want. Run such a server only where you
  trust everyone who can reach it.

Your token is kept in the OS keychain, or in `~/.weslo/credentials` (readable only by you).
`weslo logout` revokes it on the server too.

**How do I move cards in or out?**
`weslo import <file>` creates cards from:
- a markdown checklist: `## Column` headings, then `- [ ] title` items;
- a CSV with a `title` column, plus any of `column`, `assignees`, `labels`, `priority`, `due`
  and `description`;
- JSON: a weslo export, or a list of cards.

Run `--dry-run` first to see what it will do. Columns and people the board doesn't have are
reported, not guessed. `weslo export` writes JSON (everything), markdown or CSV, and an export
imports straight back into another board.

**A repository should use a different board.**
`weslo link <board>` points the repository at a board you are already on. `weslo unlink`
detaches it, and the board stays on the server.

**Does it work offline?**
Yes. Writes made offline are queued in `.weslo/cache/`, shown as pending, and sent when the
connection returns. `weslo sync` sends them now and reports conflicts. `--offline` forces
offline mode for one command.

**Can scripts use it?**
Every command takes `--json` and prints exactly one JSON document to stdout. Exit codes are
stable:

| Code | Meaning |
| --- | --- |
| 0 | Success |
| 1 | Something else went wrong |
| 2 | Usage |
| 3 | Not signed in |
| 4 | Not found |
| 5 | Forbidden |
| 6 | Conflict |
| 7 | Offline |
| 8 | Git precondition |
| 130 | Interrupted |

See [the command reference](commands.md).

**Why didn't my commit link to the card?**
Commits are linked by the post-commit hook, which runs the `weslo` on your PATH. With `npx` alone
there is no `weslo` on the PATH, and the hooks quietly do nothing. Install weslo globally, or run
`weslo sync` to link commits by hand. `weslo doctor` says whether the hooks are installed.

**How do I get Tab completion?**
Add one line to your shell's startup file:
- bash: `eval "$(weslo completion bash)"` in `~/.bashrc`
- zsh: `eval "$(weslo completion zsh)"` in `~/.zshrc`
- fish: `weslo completion fish | source` in `~/.config/fish/config.fish`

It completes commands, flags, card numbers (with their titles) and column names, from the local
cache, so it is instant and works offline.

**How do I upgrade?**
Run `weslo upgrade`. It uses whichever package manager installed weslo. Under `npx`,
`npx weslo@latest` always runs the newest version. Once a day weslo mentions a newer version on
stderr. Turn that off with `WESLO_NO_UPDATE_CHECK=1` or `weslo config set ui.updateCheck false`.

**"Someone on this server already has a board named …"**
Board names are unique per server. Run `weslo init` again and choose another name, or ask the
board's owner to `weslo invite` you.

**Something is wrong. What do I send?**
- `weslo doctor` checks node, git, sign-in, the server, the hooks and the cache, and gives the
  command that fixes each problem.
- `weslo doctor --bundle` writes a redacted diagnostic file. Read it, then attach it to an
  issue.

**Can an AI agent use the board?**
Yes, as a member marked `(agent)`, through `weslo mcp`. See [agents](agents.md).

**Where is my data?**
See [privacy](privacy.md).

**How do I remove weslo?**
- **From a repository:**
  1. `weslo hooks uninstall` takes out the git hooks.
  2. `weslo unlink` detaches the board. The board stays on the server.
  3. Delete `.weslo/` if you don't want its config or cache either.
- **From your machine:**
  1. `weslo logout` revokes your token on the server and forgets it here.
  2. `npm uninstall -g weslo` (or `@weslo/cli`) removes the program.
  3. `rm -rf ~/.weslo` removes your settings and logs.
- **The `weslo serve` database:**
  `docker rm -f weslo-serve-postgres && docker volume rm weslo-serve-data`.
- **Your account on a server:** `weslo account delete`. See [privacy](privacy.md).
