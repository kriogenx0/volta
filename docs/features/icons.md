# Icons

`Icon` draws a small symbol by name: `<Icon type="trash" />`. It draws it one of three ways, found by `type`, and which way matters, because only one of them works everywhere.

## How an icon is drawn

| Way | Types | Shows | Source |
| --- | --- | --- | --- |
| Inline SVG | 64 drawings and 26 other names for them (`xmark` and `close`, `chevron.down`, `trash`, `spinner`, ...) | everywhere, with no font | `components/Icon/svgIcons.js` |
| The "Volta Icons" font | the names in `icons.js` that have no drawing | only where that font is loaded; the library does not load it | `components/Icon/icons.js` |
| SF Symbols | the names in `unicodeIcons` that have no drawing | only on Apple systems with the SF fonts | `unicodeIcons` in `icons.js` |

`Icon` tries the SVG first, so a name that has a drawing never reaches the fonts. Every icon the components use has a drawing, which is what keeps the library working off Apple systems.

A drawn icon is an `<i class="volta-icon icon icon-svg icon-<type>">` holding an `<svg>`: 1em square, stroked in `currentColor` (so it takes the text colour and size), round ends, hidden from assistive technology. Some are solid (`circle.fill`, `checkmark.circle.fill`, `folder.fill`): the shape is filled in the text colour and the glyph is cut out of it in the page colour. Pass `aria-hidden="true"` on the `<i>` for a decorative one, as the components do. `size="small"` makes it 80% (it is the only size). The `spinner` turns, and holds still under `prefers-reduced-motion`.

An unknown `type` renders an empty `<i>` and logs a warning.

## Adding a drawn icon

Add a list of path `d` strings to `svgIcons.js` on a 24 x 24 grid, and it works at once. Name it after the SF Symbol where there is one, and add the older or common spellings to `aliases`. `tests/Icon/Icon.test.jsx` checks every entry (viewBox, stroke, valid path data, not exposed to assistive technology), and the Icon page of the styleguide lists every drawing with its other names.

## Where the icons are used

Every type a component passes to `Icon` is checked by `tests/Icon/iconTypesInComponents.test.js`, which reads the component sources (`<Icon type=...>`, `icon:` entries in `Message` and `Badge`, and the `*_ICONS` tables in `ToastMessage` and `FilePicker`) and fails, naming the type, for any that has no drawing. It sees string literals only, so a type built at run time is not found.

`FilePicker` names its icons in one table, `FILE_ICONS` (`audio` is `volume-up`, `image`, `video` is `video-camera`, anything else `file`). `Message.typeDetails[type].icon` is the icon type for a message, and `Badge` and `ToastMessage` keep theirs in a table too.

The three components that used Font Awesome classes (`ImagePicker`, `Message`, `FileUploader`) no longer depend on it; `tests/noFontAwesome.test.js` fails if a component goes back to `fa-` classes.

## File sizes

`FileUtil.size(bytes)` (`util/FileUtil.js`) writes a byte count in decimal units: `999 -> "999 B"`, `1500 -> "1.5 kB"`, `1234567 -> "1.23 MB"`, at most two decimals, `""` for anything that is not a number. It used to call an undefined `size` and throw; nothing called it. It does not use a library.

## Tests

`tests/Icon/Icon.test.jsx`, `tests/Icon/iconTypesInComponents.test.js`, `tests/ImagePicker/ImagePickerIcons.test.jsx`, `tests/FileUploader/FileUploaderIcons.test.jsx`, `tests/Message/Message.test.jsx`, `tests/noFontAwesome.test.js`, `tests/util/FileUtil.test.js`.

## Known limits

- **A name with no drawing still needs a font.** Only the types the components use are guaranteed; an app that passes `<Icon type="applewatch" />` gets a glyph only where the SF fonts are installed.
- The drawn icons are outlines (with a few solid ones), so they are not identical to the SF Symbols on a Mac that has them: the drawing is always used, even there.
- The glyph table in `icons.js` is marked "copied from @marcom/ac-sasskit"; whether it may be redistributed is unanswered, and nothing here ships those fonts.
- `tests/Icon/iconTypesInComponents.test.js` can't see a type built at run time (the `Empty` `icon` prop takes whatever the caller names).

## History

- 2026-11-05 (branch `backlog/replace-font-awesome-icons-and-fix-file-size`, not merged or deployed): inline SVG icons added to `Icon`; `ImagePicker`, `Message` and `FileUploader` moved off Font Awesome; `FileUtil.size` fixed.
- Checked: the six glyphs were drawn on a sheet and looked at (rendered with `sips`), and read as trash, ring, cloud with arrow, check in a circle, cross in a circle, and arrow in a circle.
- Not verified: the icons in place inside `ImagePicker`, `Message` and `FileUploader` in a browser, light and dark, at desktop and mobile widths.
- 2026-12-02 (branch `backlog/icons-show-only-where-sf-fonts-are-installed`, not merged or deployed): the 11 types the task named already had drawings on `main`. Found and drawn the four that did not (`file`, `video-camera`, `volume-up` in `FilePicker`, `exclamationsolid` in `ToastMessage`), moved `FilePicker`'s icon choice into a `FILE_ICONS` table, added the test that fails for a component icon with no drawing, and removed `size="large"` from the Icon example (it isn't a size). Not checked in a browser, on a machine without SF Pro or anywhere else.
