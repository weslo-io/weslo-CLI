---
"@weslo/cli": patch
---

`weslo label 18 ""` and `weslo add … --label ""` say "A label cannot be empty" before sending
anything, instead of the server's "labels.3: Too small: expected string to have >=1 characters".
Label names are trimmed.
