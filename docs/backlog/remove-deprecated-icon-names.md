---
priority: p4
components: [Icon]
---

# Remove the deprecated icon names in the next major version

`Icon` still takes its names from before Lucide (`xmark`, `chevron.down`, ...) and warns once for each (see `docs/features/icons.md`). Alex asked to keep them until the next major version (2027-01-01).

Do this only as part of a major version: it breaks any app that still passes an old name.

## Requirements

- Delete `components/Icon/deprecatedNames.js` and `tests/Icon/deprecatedNames.test.jsx`.
- In `components/Icon/Icon.jsx`, remove `currentName`, `warned`, `Icon.resetDeprecationWarnings`, the deprecated `propTypes` entry and the `filledNames` default for `fill` (back to `fill = false`).
- Keep the old-to-new table in `components/Icon/README.md`, reworded to say the names are gone.
- Update `docs/features/icons.md`.

## Acceptance criteria

- An old name renders an empty `<i>` and logs "Icon type not recognized".
- `make test` passes.
