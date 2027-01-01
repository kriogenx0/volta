# Icons

`Icon` draws a small symbol by name: `<Icon type="trash" />`. Every icon comes from [Lucide](https://lucide.dev) (ISC licence, the `lucide` package) and is drawn as inline SVG, so it shows everywhere with no font.

## How an icon is drawn

`components/Icon/lucideIcons.js` maps about 100 names to Lucide icon nodes. The names are Lucide's own (`x`, `chevron-down`, `circle-check`, `trash`, `loader-circle`, ...), so its site can be used to find one; `close` and `spinner` are other names for `x` and `loader-circle`. The icons are imported one by one, so a bundle carries only these.

An app can draw any other Lucide icon by passing its node: `import { Rocket } from 'lucide'; <Icon type={Rocket} />`.

The result is an `<i class="volta-icon icon icon-svg icon-<type>">` holding an `<svg>`: 1em square, stroked in `currentColor` at Lucide's 2px weight (so it takes the text colour and size), hidden from assistive technology. Pass `aria-hidden="true"` on the `<i>` for a decorative one, as the components do. `size="small"` makes it 80%. `fill` fills the shape in the text colour, for a solid outline such as `circle` (the `IndicatorDot`) or `star`. The spinner turns, and holds still under `prefers-reduced-motion`.

An unknown `type` renders an empty `<i>` and logs a warning.

## Deprecated names

`components/Icon/deprecatedNames.js` maps the 138 names from before Lucide (`xmark`, `chevron.down`, `gear`, ...) to the Lucide name. They draw the Lucide icon, not the old artwork. Each logs one console warning naming the replacement, in production builds too, because the library can't tell which kind of build it is in. `circle.fill`, `star.fill` and `arrowtriangle.right.fill` stay solid. The element keeps the name it was given (`icon-xmark`, `data-type="xmark"`).

The list for apps to switch by is in [the Icon README](../../components/Icon/README.md#switching-from-the-old-names). Removing the names is [remove-deprecated-icon-names.md](../backlog/remove-deprecated-icon-names.md), for the next major version. Volta's own components can't use them: `iconTypesInComponents.test.js` accepts current names only.

## Where the components use them

`CloseButton`, `Tag`, `TagInput`, `FilePicker` and `MultiSelect` (`x`); `Dropdown` and `MultiSelect` (`chevron-down`); `ActionMenu` (`ellipsis`); `NavBar` (`menu`, `x`); `IndicatorDot` (`circle`, filled); `Badge` and `Message` (`circle-check`, `circle-x`); `ToastMessage` (`info`, `circle-check`, `triangle-alert`, `circle-alert`); `FileUploader` (`circle-arrow-up`, `circle-x`); `ImagePicker` (`cloud-upload`, `spinner`, `trash`); `FileManager` (`circle-chevron-left`, `folder`, `file`); `FilePicker` (`file`, `image`, `video`, `volume-2`); `ImageCrop` (`image`, `fold-vertical`, `unfold-vertical`); `VideoPlayer` (`video-off`); `ClipboardHover` (`clipboard-list`); `Slider` (`minus`, `plus`); `Empty` takes any name.

The styleguide's Icons page shows every named icon, searchable by any of its names, with the code to use the chosen one.

## Adding an icon

Import it from `lucide` in `lucideIcons.js` and add it under its Lucide name (kebab-case). `tests/Icon/Icon.test.jsx` draws every entry. `tests/Icon/iconTypesInComponents.test.js` reads the component sources and fails, naming the type and file, for any icon a component names that isn't in the list. It sees string literals only, so a type built at run time (such as `Empty`'s `icon` prop) isn't checked.

## File sizes

`FileUtil.size(bytes)` (`util/FileUtil.js`) writes a byte count in decimal units: `999 -> "999 B"`, `1500 -> "1.5 kB"`, `1234567 -> "1.23 MB"`, at most two decimals, `""` for anything that is not a number.

## Tests

`tests/Icon/Icon.test.jsx`, `tests/Icon/iconTypesInComponents.test.js`, `tests/Icon/deprecatedNames.test.jsx` (every old name draws its replacement, warns once and is in the README), the icon checks in the component tests (`Badge`, `CloseButton`, `IndicatorDot`, `Message`, `FileUploader`, `ImagePicker`, `VideoPlayer`, ...), the Icons page in `tests/styleguideSmoke.test.jsx`, `tests/noFontAwesome.test.js`, `tests/util/FileUtil.test.js`.

## Known limits

- Lucide has no solid variants. The old filled marks (`Badge`'s check and cross, `FileManager`'s folder and file) are outlines now.
- The old logo names (`apple`, `facebook`, `twitter`, ...) draw nothing: Lucide has no logos.

## History

- 2026-11-05: inline SVG icons added; `ImagePicker`, `Message` and `FileUploader` moved off Font Awesome; `FileUtil.size` fixed.
- 2026-12-10: every icon now comes from Lucide. The icon-font glyph table, the SF Symbols characters and the `SF_Symbol`/`Volta Icons` font names were removed, along with the hand-drawn SVG set. Checked with the unit tests and in a browser (styleguide Icons page and the components that use icons, light and dark, desktop and 375px). Not deployed; volta is a library.
- 2027-01-01: the Lucide change landed on `main`, replacing the hand-drawn icons added there in the meantime. `tests/Icon/iconTypesInComponents.test.js` now checks component icon names against `lucideIcons.js`. All tests, lint and both builds pass; the Icons page and six components that use icons were checked in Chromium at 1280px (light) and 375px (dark).
- 2027-01-01: the old names came back as deprecated names for the same Lucide icons, until the next major version, and 43 more Lucide icons were named so that each has a replacement.
