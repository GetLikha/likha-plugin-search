# Likha Web — Client-Side Site Search (`likha-plugin-search`)

Optional, `$0`-cost static site search plugin for [Likha Web](https://github.com/GetLikha/Likha-Web).

## Features

- **Static `assets/search-index.json` Generation:** Indexes pages, headings/sections, CMS articles, Storefront products/menu items, and contact details (`mailto:`, `tel:`) at export/publish time.
- **`#Hashtag` Targeting & Filtering:** Tag sections, elements, or products with `data-likha-tags="#coffee #iced"` or inline `#tags` to control search visibility and jump directly to `page.html#anchor`.
- **Exclusion & Custom Targets:** Use `data-likha-search="exclude"` to hide navigation/footers and `data-likha-search-target="#anchor"` to route clicks to a specific section.
- **Zero Backend, DOM-XSS Safe:** Runs with zero external APIs (`connect-src 'self'`) and constructs all result nodes via `createElement` + `textContent`.

## License

AGPL-3.0-only — Copyright (c) 2026 Likha / Asensado.
