---
priority: p2
components: [ActionMenu, Button, CloseButton, Dropdown, NativeSelect, Map]
---

# Bring seven component READMEs back in line with the code

`tests/componentReadmes.test.js` fails 7 tests on `main` (found 2026-11-17, while doing `tabs-unselected-text-contrast`; unrelated to it):

- **"documents the props of X"** for `ActionMenu`, `Button`, `CloseButton`, `Dropdown` and `NativeSelect`: the component accepts a prop its README's props table doesn't list (for `ActionMenu` it is `aria-label`; the test output names the rest).
- **"is mentioned in a heading"** for `Map`: `setGoogleMapsKey` and `getGoogleMapsKey` have no heading in `components/Map/README.md`.

## Requirements

- Document each missing prop (type, default, what it does) in the component's README, reading the code first. Where a prop is not meant to be public, remove it from the component's `propTypes` instead.
- Give `setGoogleMapsKey` and `getGoogleMapsKey` their own headings in the Map README.

## Acceptance criteria

- `make test` passes with no failures.
