# @weslo/cli

## 0.1.1

### Patch Changes

- 52996e0: Install Weslo as `@weslo/cli`: `npm install -g @weslo/cli`, or `npx @weslo/cli@latest` to run it
  without installing. Both give you the `weslo` and `wl` commands. There is no unscoped `weslo`
  package, because npm refuses that name as too similar to an existing one. `weslo upgrade`, when
  run through npx, now suggests `npx @weslo/cli@latest`, and the npm page has the getting-started
  guide.
