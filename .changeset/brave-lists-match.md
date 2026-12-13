---
"ultrahtml": patch
---

Fix selector lists that contain compound or complex selectors, like `h1.title, h2.title` or `div p, span`. `querySelector`, `querySelectorAll` and `matches` threw an `Unhandled selector` error for them.
