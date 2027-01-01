# Volta design system

UI work in this repo follows the Volta design system. Tokens: `styles/_colors.scss` (`--v-*` variables). Full token set and guidelines: https://claude.ai/artifact/NvqB2qq26do7JhME6sBdDY


Rules for any AI agent (or human) writing UI with Volta. Read `tokens.json` for values; never guess them. Where a rule and the existing code disagree, the rule wins and the code is the thing to fix.

## What belongs in Volta

- **No application or business logic.** Volta never holds an app's logic, data or domain: no business rules, workflows, app API calls, real records, or names and copy from one app. Props, examples and tests use generic placeholder content.
- **Shared UI components are welcome.** Moving a reusable component here is encouraged, as long as it carries none of the above. Strip it first: data comes in through props, actions go out through callbacks, and the business part stays in the app.
- **Ask Alex before adding one.** When a component looks reused, in several apps or several places in one, ask Alex whether to add it to Volta. Don't move it unasked, and don't leave the duplicate unmentioned.

How an app layers on Volta: [base_layer.md](../features/base_layer.md).

## 1. Always

1. **Use tokens, never literals.** Every colour, space, radius, shadow and z-index comes from `tokens.json`. In SCSS use the `--v-*` custom properties (table in README). No hex, `rgb()`, `#f00`, `#ccc`, `#fff`.
2. **One variable, two themes.** Colour tokens flip under `[data-theme='dark']` and `prefers-color-scheme`. Reference the token once. Do not add `@include dark { … }` blocks or `_dark` Sass variables to new code.
3. **Reuse before you build.** Check `components/index.js` (92 exports) first. Compose existing components; add a variant or prop rather than a sibling component.
4. **Variants are props.** `<Button variant="primary" size="small">`. Not new CSS classes, not `bsStyle`, not `tiny`.
5. **Accent is runtime-set.** Anything "brand coloured" uses `--v-accent` / `--v-accent-hover` / `--v-accent-subtle`. Never hard-code the blue.
6. **Keep contrast.** Body text 4.5:1 on its ground in both themes. `text-subtle` and `inactive` never carry essential information. Never convey state by colour alone.
7. **Motion uses the global speed.** `transition: … var(--v-anim-speed) var(--v-anim-ease)`. Respect `prefers-reduced-motion`.
8. **Every interactive element has** a visible focus state, a hover state, a disabled state, and works from the keyboard. Icon-only buttons need `aria-label`.
9. **Forms:** wrap controls in `Field` (label + hint + error). Errors use `danger` plus message text, shown via `ErrorMessage`.
10. **New component checklist:** `components/<Name>/<Name>.jsx`, `<Name>.scss`, `index.js`, PropTypes, an `<Name>-examples.jsx` for the styleguide, export in `components/index.js`, a test if it has logic.

11. **Hover everything interactive** with a subtle change (a step of `surface-muted`, `border-strong` or `accent-hover`), and keep animations to the global speed.
12. **Document spacing.** Every margin and padding uses a `space-*` token; new values require adding a token first.

13. **Theme in one place.** A single theme file colours the whole UI and every component has light and dark. Typography lives in one file (`styles/type.scss`).
14. **Prefer native elements** (`button`, `input`, `select`, checkbox, radio, popover) under the styling, kept functional but restyled. Every component is accessible: roles, labels, keyboard, focus.
15. **React Hooks are preferred.** Write new components as function components using hooks (`useState`, `useEffect`, `useRef`, `useId`, …), with default parameters instead of `defaultProps`. Don't add new class components. Existing class components are converted when you are already changing them and the conversion is low-risk (see `docs/README.md`, Known gaps); don't rewrite working code only to change its style. The one exception is an error boundary, which React still requires to be a class.

## 2. Never

- Never use Tailwind classes (`bg-gradient-to-br from-lilac`, `rounded-lg`, `dark:`) in components. The repo has no Tailwind setup; they were removed from `Button.jsx`.
- Never use `!important`, inline `style` for colour/spacing, or `z-index` numbers. Use the `z-*` tokens.
- Never add gradients, glows, or decorative shadows beyond `shadow-sm/md/lg`.
- Never use more than one `primary` button per view region.
- Never use pt units, vendor-prefix mixins, or `lodash`/`moment` in new code (`date-fns` is present; prefer the platform).
- Never import from `styles/_colors.scss` legacy names (`$color_*`, `$base_*`, `$active_color`, `legacy-color()`). They are deprecated aliases kept only for old files.
- Never invent a token. If one is missing, propose it in `tokens.json` first.

## 3. Choosing things

| Need | Use |
| --- | --- |
| Main action | `Button variant="primary"` |
| Secondary action | `Button variant="default"` |
| Low emphasis / toolbar | `Button variant="link"` |
| Destructive | `Button variant="danger"`, behind a confirm `Dialog` |
| On/off setting, applies immediately | `Toggle` |
| On/off choice submitted with a form | `Checkbox` |
| One of 2-5 | `RadioGroup` or `SegmentedControl` |
| One of many | `NativeSelect` / `ComboBox` / `AutoComplete` |
| Blocking decision | `Dialog` / `ModalAlert` |
| Side form or detail | `Drawer` |
| Transient message | `Message` |
| Empty state | `Empty` |

## 4. Scale cheat-sheet

- Spacing: 4 / 8 / 12 / 16 / 24 / 32. Snap legacy 5→4, 7→8, 10→8 or 12, 15→16, 20→24.
- Radius: 4px by default; 2 for tiny; 10 for overlays; pill for toggles/avatars.
- Type: 14px body, 12px small, 21px section, 32px page title. Weights 400 / 500 only; 600 for primary button labels.
- Breakpoint: 640px (`@include mobile`).

## 5. Cleanup backlog (do when touching these files)

1. Replace the ~130 hard-coded hexes in `components/**/*.scss` (most: `#ccc` ×33, `#fff` ×31, `#000`, `#333`, `#eee`, `#888`) with tokens.
2. Remove `legacy-colors.scss`, the `_dark` alias variables and the duplicate `$spacing` / `$z-fixed` definitions.
3. See `docs/backlog/` for the task files.
4. Replace off-scale values: radii 3 / 5 / 50px, font sizes 10pt / 11px / 150%, custom blues (`#0070c9`, `#0055b7`, `#1274e0`) → `accent`.
