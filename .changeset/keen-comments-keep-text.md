---
"ultrahtml": patch
---

Fix `parse` dropping the text just before a comment, so `<p>a<!-- -->b</p>` keeps `a`.
