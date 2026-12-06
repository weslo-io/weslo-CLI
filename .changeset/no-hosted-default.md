---
"@weslo/cli": minor
"@weslo/sdk": minor
"@weslo/server": patch
---

There is no hosted Weslo, so nothing points at one.

- **Default server.** The CLI and the SDK now default to `http://localhost:8787/v1`, where
  `weslo serve` listens, not to `api.weslo.dev`. When nothing answers there, the error says to
  run `weslo serve` or set `WESLO_SERVER`. A team's server is still set with `WESLO_SERVER` or
  `server` in `.weslo/config.json`.
- **Optional Redis.** The self-hosting compose file has it as a profile (§17): set
  `COMPOSE_PROFILES=redis` and `REDIS_URL=redis://redis:6379`. The server treats an empty
  environment variable as unset.
- **A `next` release channel** (§17). A manual run of the release workflow publishes a snapshot
  of main under the npm `next` tag, for `npx weslo@next`.
