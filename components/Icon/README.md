# Icon

A single icon, drawn as SVG and picked by name, that takes the colour and size of the text around it.

## When to use

- **A symbol next to text** (a chevron on a menu button, a check beside a status), or inside another component such as a `Button`.
- An icon that is the only content of a button is an [`IconButton`](../IconButton/README.md), or a `Button` with an `aria-label`. A close "x" is [`CloseButton`](../CloseButton/README.md). A coloured status mark is [`Badge`](../Badge/README.md) or [`IndicatorDot`](../IndicatorDot/README.md).

## Usage

```jsx
import { Icon } from 'volta';
import { Rocket } from 'lucide';

<>
  <Icon type="chevron-down" aria-hidden="true" />
  <Icon type="check" size="small" aria-hidden="true" />
  <Icon type="trash" role="img" aria-label="Delete" />
  <Icon type="circle" fill aria-hidden="true" />
  <Icon type={Rocket} aria-hidden="true" />
</>;
```

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `type` | `string` or Lucide icon node | | Required. A name from `lucideIcons.js` (Lucide's own names: `chevron-down`, `x`, `trash`, `circle-check`, ...; the styleguide's Icons page shows them all), or any icon node imported from `lucide`. The [old names](#switching-from-the-old-names) are deprecated. |
| `size` | `'small'` | | `Icon.sizes` lists the options. `'small'` is 80% of the surrounding text size; without it the icon is the text size. |
| `fill` | `bool` | `false` | Fills the shape in the text colour, for a solid outline such as `circle` or `star`. |
| `className` | `string` | | Added to the `<i>`. |

Any other prop (`aria-hidden`, `role`, `aria-label`, `title`, `data-*`) goes to the `<i>`. An unknown name logs "Icon type not recognized" and renders an empty `<i>`.

## The icons

Every icon comes from [Lucide](https://lucide.dev) (ISC licence) and is drawn as inline SVG on a 24 x 24 grid with a 2px stroke and round ends, so it needs no font. About 100 are named in `components/Icon/lucideIcons.js`; `close` and `spinner` are other names for `x` and `loader-circle`. The spinner turns, and holds still for reduced motion. To add a named icon, import it from `lucide` in that file under its Lucide name.

## Switching from the old names

Names from before Lucide (`xmark`, `chevron.down`, ...) are deprecated. They still draw, as the Lucide icon, and each logs one console warning with the name to use. They go in the next major version, so switch an app when it updates Volta: search its code for the names in the left column, or open its pages and read the console.

Class names and `data-type` follow the name passed, so an app that styles `.icon-xmark` needs `.icon-x` after switching. Logos (`apple`, `applelogo`, `facebook`, `instagram`, `linkedin`, `pinterest`, `qqweibo`, `qzone`, `renren`, `snapchat`, `tumblr`, `twitter`, `weibo`) have no replacement, because Lucide has no logos: they draw nothing and log "Icon type not recognized".

| Old name | Use |
| --- | --- |
| `arrow.down` | `arrow-down` |
| `arrow.left` | `arrow-left` |
| `arrow.right`, `link` | `arrow-right` |
| `arrow.up` | `arrow-up` |
| `checkmark.seal.fill` | `badge-check` |
| `object` | `box` |
| `checkmark` | `check` |
| `chevron.down`, `chevrondown`, `paddledown` | `chevron-down` |
| `chevron.left`, `chevronleft`, `paddleleft` | `chevron-left` |
| `chevron.right`, `chevronright`, `paddleright` | `chevron-right` |
| `chevron.up`, `chevronup`, `paddleup` | `chevron-up` |
| `sortable` | `chevrons-up-down` |
| `circle.no.fill` | `circle` |
| `exclamationmark.circle.fill`, `exclamationcircle`, `exclamationsolid` | `circle-alert` |
| `downloadcircle`, `downloadsolid` | `circle-arrow-down` |
| `arrow-up-circle`, `uploadsolid` | `circle-arrow-up` |
| `checkmark.circle.fill`, `check-circle`, `checkcircle`, `checksolid` | `circle-check` |
| `chevrondowncircle` | `circle-chevron-down` |
| `chevron.backward.circle.fill`, `chevronleftcircle` | `circle-chevron-left` |
| `chevronrightcircle` | `circle-chevron-right` |
| `chevronupcircle` | `circle-chevron-up` |
| `circle.circle.fill` | `circle-dot` |
| `minuscircle`, `minussolid` | `circle-minus` |
| `pausecircle` | `circle-pause` |
| `playcircle`, `playsolid`, `playalt` | `circle-play` |
| `plus.circle.fill`, `pluscircle`, `plussolid` | `circle-plus` |
| `questionmark.circle`, `questionmark`, `question`, `questioncircle`, `questionsolid` | `circle-question-mark` |
| `stopcircle`, `stopsolid` | `circle-stop` |
| `person.crop.circle`, `profile` | `circle-user` |
| `xmark.circle.fill`, `times-circle`, `reset`, `resetcircle`, `resetsolid` | `circle-x` |
| `circle.fill` | `circle` with `fill` |
| `list.clipboard` | `clipboard-list` |
| `square.and.arrow.down` | `download` |
| `more` | `ellipsis` |
| `external` | `external-link` |
| `doc`, `doc.fill` | `file` |
| `doc.text.magnifyingglass` | `file-search` |
| `doc.plaintext`, `doc.richtext.fill` | `file-text` |
| `arrow.up.doc` | `file-up` |
| `flag.circle.fill` | `flag` |
| `rectangle.compress.vertical` | `fold-vertical` |
| `folder.fill` | `folder` |
| `locales` | `globe` |
| `square.grid.4x3.fill` | `grid-3x3` |
| `house.fill` | `house` |
| `info.circle`, `infocircle` | `info` |
| `square.stack.3d.up` | `layers` |
| `rectangle.grid.2x2`, `grid` | `layout-grid` |
| `list.bullet`, `list.bullet.circle.fill`, `listcircle` | `list` |
| `location.fill.viewfinder` | `locate-fixed` |
| `envelope` | `mail` |
| `location.slash.fill` | `map-pin-off` |
| `location.magnifyingglass` | `map-pin-search` |
| `line.3.horizontal`, `bars` | `menu` |
| `desktopcomputer`, `mac`, `screen` | `monitor` |
| `laptopcomputer.and.iphone` | `monitor-smartphone` |
| `pencil-alt`, `pencil.circle.fill`, `editpencil` | `pencil` |
| `pin.fill` | `pin` |
| `arrowtriangle.right.fill` | `play` with `fill` |
| `rectangle` | `rectangle-horizontal` |
| `replay`, `replaycircle` | `rotate-ccw` |
| `arrow.clockwise` | `rotate-cw` |
| `magnifyingglass`, `searchicon` | `search` |
| `gear` | `settings` |
| `bag` | `shopping-bag` |
| `slider.horizontal.3` | `sliders-horizontal` |
| `iphone` | `smartphone` |
| `square.and.pencil` | `square-pen` |
| `play.rectangle` | `square-play` |
| `favorite` | `star` |
| `star.leadinghalf.filled` | `star-half` |
| `star.fill` | `star` with `fill` |
| `ipad.landscape` | `tablet` |
| `ipad/iphone` | `tablet-smartphone` |
| `exclamationmark.triangle`, `exclamationmark.triangle.fill`, `exclamation.triangle`, `exclamation` | `triangle-alert` |
| `appletv`, `appletv.fill` | `tv` |
| `undo` | `undo-2` |
| `rectangle.expand.vertical` | `unfold-vertical` |
| `person` | `user` |
| `video-camera` | `video` |
| `video.slash` | `video-off` |
| `speaker.wave.2`, `volume-up`, `audio` | `volume-2` |
| `applewatch`, `applewatch.watchface` | `watch` |
| `xmark`, `multiply`, `times` | `x` |

## Theming

The icon is drawn with the text colour of its parent, so it follows the theme: set the colour on the parent, not on the icon.

## Accessibility

- It renders an `<i>` with no role and no label. Next to text, pass `aria-hidden="true"` so the glyph is not read out.
- An icon that carries meaning on its own needs a name: `role="img"` with an `aria-label`, or put it inside a control that has one (an icon-only button needs `aria-label`).
- Don't convey state by the icon or its colour alone; pair it with text.

## Do and don't

- Do use a name from the styleguide's Icons page; an unknown name shows nothing.
- Do pair an icon with a text label wherever space allows.
- Don't set the colour or size with inline `style`; use the parent's text colour and `size`.
- Don't use an icon as a button by itself; use `IconButton`.
- Don't use an icon whose meaning isn't obvious without a label or a tooltip.
