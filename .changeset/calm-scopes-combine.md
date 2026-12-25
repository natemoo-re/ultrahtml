---
"ultrahtml": patch
---

Fix the `scope` transformer for selectors with combinators: compound parts such as `p.b` in `div > p.b` no longer repeat the whole selector, and the elements matched by each part now get `data-scope`.
