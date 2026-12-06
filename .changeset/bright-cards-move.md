---
"@weslo/cli": minor
"@weslo/core": minor
"@weslo/server": patch
---

Session 7: the core CLI commands.

- **`@weslo/cli`**: `add`, `list`, `card`, `move`, `assign`, `done`, `comment`, `edit`, `rm`,
  `watch`/`unwatch`, `check`, `label`, `due`, `priority`, `boards` (create, rename, archive),
  `columns` (add, rm), `members`, `invite`, `who`, `activity`, and `feed`.
  - `weslo list` reproduces the §7.3 table byte for byte at 80 columns, widens the title on
    wider terminals, and sorts by most recent activity.
  - Card IDs resolve per §7.5: `18`, `#18`, or a title prefix/substring; an ambiguous match
    asks, or exits 4 under `--json`/`--yes`.
  - `--due` understands `friday`, `tomorrow`, `+3d`, `next monday` and ISO dates.
  - `weslo edit` opens the card in `$EDITOR` as YAML front matter + markdown and sends only
    what changed, guarded by the card's version.
  - `weslo feed` streams live events one per line (NDJSON under `--json`) until Ctrl-C.
- **`@weslo/core`**: a schema for every `--json` document the CLI prints (`OUTPUT_ENVELOPES`,
  `parseOutput`).
- **`@weslo/server`**: a board created with a custom column list now recognises the standard
  names — so the Done column of a board made by `weslo init` is actually treated as done.
