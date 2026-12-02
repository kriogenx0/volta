---
priority: p2
components: [Tabs, TabsRouted, TabBar]
branch: backlog/tabs-unselected-text-contrast
---

# Unselected tab labels are almost unreadable in light mode

`components/Tabs/Tabs.scss` colours a tab's label with `--v-color-base-less-subtle` (`#cccccc`) in light mode. On the white page that is **1.61:1**, where text needs 4.5:1. In dark mode it uses `--v-color-trim-subtle` and is fine (11.4:1). It is a text colour taken from the border-colour ladder, so it also doesn't follow the theme's text tokens.

## Requirements

- Colour the unselected label from a text token: `--v-color-trim-subtle` (8.5:1 on white in the stock palette) for both schemes, which makes the dark-mode override unnecessary.
- Keep the selected tab distinct (accent colour and underline). Selected-vs-unselected must not rely on colour alone: the underline already carries it.
- Check `TabsRouted` and `TabBar`, which are tab strips of their own, for the same colour.

## Acceptance criteria

- A test (read the stylesheet, as `tests/contrast.test.js` does for the token pairs) asserts the unselected tab text meets 4.5:1 on the page in light and dark.
- Checked in a browser in light and dark, under a non-default theme (`Theme.applyTheme('sepia')`).

## Unverified

Built on this branch: `Tabs.scss` colours the unselected label with `--v-color-trim-subtle` in both schemes (the dark override is gone), and `tests/contrast.test.js` asserts the label and hover colours meet 4.5:1 in light and dark. `TabBar` and `TabsRouted` are aliases of `Tabs`, so they share the stylesheet. The only open item is the browser check; delete this file once it passes.

- **Not run:** the check in a real browser in light and dark under `Theme.applyTheme('sepia')`. The dev server could not listen on a port and headless Chrome could not start in this environment.
- **To verify:** `make dev` (or `npm run dev`), open the Tabs page of the styleguide, and in the console run `Theme.applyTheme('sepia')`, then toggle light and dark. Unselected labels should read clearly, the selected tab stays accent-coloured with its underline, and hover darkens an unselected label.
