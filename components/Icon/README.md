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
| `type` | `string` or Lucide icon node | | Required. A name from `lucideIcons.js` (Lucide's own names: `chevron-down`, `x`, `trash`, `circle-check`, ...; the styleguide's Icons page shows them all), or any icon node imported from `lucide`. |
| `size` | `'small'` | | `Icon.sizes` lists the options. `'small'` is 80% of the surrounding text size; without it the icon is the text size. |
| `fill` | `bool` | `false` | Fills the shape in the text colour, for a solid outline such as `circle` or `star`. |
| `className` | `string` | | Added to the `<i>`. |

Any other prop (`aria-hidden`, `role`, `aria-label`, `title`, `data-*`) goes to the `<i>`. An unknown name logs "Icon type not recognized" and renders an empty `<i>`.

## The icons

Every icon comes from [Lucide](https://lucide.dev) (ISC licence) and is drawn as inline SVG on a 24 x 24 grid with a 2px stroke and round ends, so it needs no font. About 60 are named in `components/Icon/lucideIcons.js`; `close` and `spinner` are other names for `x` and `loader-circle`. The spinner turns, and holds still for reduced motion. To add a named icon, import it from `lucide` in that file under its Lucide name.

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
