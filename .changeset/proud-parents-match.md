---
"ultrahtml": patch
---

Fix `:first-child`, `:last-child`, `:only-child` and `:nth-child` never matching next to a combinator, as in `ul > li:first-child`.
