---
"@weslo/cli": patch
---

`weslo serve` runs an installed `@weslo/server` instead of always fetching one through npx: it looked
the package up by its `package.json`, which the package does not export.
