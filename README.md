# slugkit

A tiny, zero-dependency library that turns any text into a clean, URL-safe slug.
It lowercases the text, removes accents, and joins the words with a separator.

```js
import { slugify } from "slugkit";

slugify("Crème brûlée");
// => "creme-brulee"

slugify("Hello, World!", { separator: "_" });
// => "hello_world"
```

Use `maxLength` to cut a slug at a word boundary: `slugify("The quick brown fox", { maxLength: 12 })`
returns `the-quick`.

Requires Node 22 or newer. Run the tests with `npm test`.

This repository is the demo project for Night Shift, a coding agent that runs on a Fly.io Sprite.
