# DatePicker

A date field: a text box that shows the chosen date and opens a one-month calendar to pick another.

## When to use

- **Picking one calendar day in a form** (a due date, a birthday), optionally limited to a range with `minDate` and `maxDate`.
- `DateInput` is the older name for the same component; see [DateInput](#dateinput).
- A bare month grid without the text box is `CalendarMini`, below. A grid that returns a `Dater` is [`Calendar`](../Calendar/README.md). A time of day is a [`TimePicker`](../TimePicker/README.md).
- It picks a date only: no time and no range of two dates. With `typeable` the user can also type the date.

## Usage

```jsx
import { DatePicker, CalendarMini, DateFormat } from 'volta';

<>
  <DatePicker label="Start date" value={start} onChange={setStart} minDate={today} />
  <DatePicker defaultValue={new Date(2026, 5, 15)} format="yyyy-MM-dd" readonly />
  <CalendarMini date={start} maxDate={deadline} onDateSelect={setStart} />
  {DateFormat({ date: start, format: 'MMM D, YYYY', empty: 'No date' })}
</>;
```

## Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `value` | `Date` | | The date shown. When it is given the picker is controlled; pass `null` for no date. A choice is reported, but the box changes only when the parent passes the new value. |
| `defaultValue` | `Date` | `null` | The starting date when `value` is not given. |
| `onChange` | `function` | | Called with a `Date` for the day the user chose. |
| `format` | `string` | `'MMM d, yyyy'` | How the date is written in the box, with date-fns tokens (`'yyyy-MM-dd'`). |
| `minDate` | `Date` | | Earlier days are greyed out and cannot be chosen. The day itself is allowed. |
| `maxDate` | `Date` | | Later days are greyed out and cannot be chosen. The day itself is allowed. |
| `disabled` | `bool` | | Native `disabled` on the text box; the calendar does not open. |
| `readonly` | `bool` | | Shows only the formatted date as text, with no box and no calendar. |
| `required` | `bool` | | Passed to the text box. |
| `typeable` | `bool` | `false` | The user can type a date: `M/D/YYYY` (or `-` or `.` between; a two-digit year means 20xx), `YYYY-MM-DD`, or `format`. It is used on Enter, on leaving the box and when the calendar closes. Text that isn't a date, or is outside `minDate` and `maxDate`, puts the date back and shows why under the box. Escape drops the typed text; the down arrow opens the calendar. There is no grey overlay, so a click on another field lands. |
| `clearable` | `bool` | `false` | An × inside the box, shown when there is a date, that empties it (`onChange(null)`). With `typeable`, emptying the text does the same. |
| `showToday` | `bool` | `false` | A "Today" button under the calendar that chooses today (disabled when today is outside the range). |
| `parseDate` | `function` | | With `typeable`: `(text) => Date` or `null`, to read typed text your own way instead of the formats above. |
| `className` | `string` | `''` | Added to the root. |
| `data-qa-id` | `string` | | Prefix for the automated-test hook on the field (`<prefix>_DatePicker`). |

Any other prop goes to the text box through `TextField` (`label`, `placeholder`, `error`, `name`, `id`, `fieldSize`, `aria-*`).

## CalendarMini props

`CalendarMini` is the calendar the picker opens: one month at a time, with "previous month", "next month" and "Mon" (jump to the current month) buttons, and a "Year" list to jump to another year, keeping the month. The list runs from the year of `minDate` to the year of `maxDate`; without them it covers a century back and 20 years ahead, and it always includes the year shown.

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `date` | `Date` | | The month shown first and the highlighted day. With none, the current month is shown and no day is highlighted. It is read again when it changes to a different moment. |
| `minDate` | `Date` | | Earlier days are disabled. |
| `maxDate` | `Date` | | Later days are disabled. |
| `onDateSelect` | `function` | | Called with a `Date` for the chosen day. |
| `showToday` | `bool` | `false` | A "Today" button under the grid. |

One day takes Tab focus: the chosen day, or the 1st. The arrow keys move a day or a week, Home and End go to the start and end of the week, and Page Up and Page Down move a month, changing the month shown when they run off it. Days outside the range are skipped, and the month arrows stop at the months of `minDate` and `maxDate`.

## DateFormat

`DateFormat({ date, format, fromNow, empty })` is a plain function that returns a string (use it as `{DateFormat({ date })}`). It uses moment tokens, not the date-fns tokens of `DatePicker`'s `format`. `format` defaults to `'MMMM D, YYYY'`; `fromNow` gives "3 days ago" instead; `empty` (default `''`) is returned when there is no `date`.

## DateInput

`DateInput` is `DatePicker` itself (`DateInput === DatePicker`), kept so existing screens keep working. It has no props or behaviour of its own; new code uses `DatePicker`.

## Accessibility

- The box is a read-only text input with `aria-haspopup="dialog"` and `aria-expanded`. It opens on focus or click, and closes on Escape, on a click outside, and when a day is chosen.
- Each day is a button named with its full date ("June 20, 2026"), `aria-pressed` for the chosen day, and `disabled` outside `minDate` and `maxDate`.
- Give the box a name with `label` (or `aria-label`).
- Opening on focus means tabbing into the box opens the calendar.

## Do and don't

- Do set `minDate` and `maxDate` instead of validating after the fact.
- Do pass `label` so the field has a visible name.
- Don't mix token styles: `format` here is date-fns (`yyyy-MM-dd`) and `DateFormat` is moment (`YYYY-MM-DD`).
- Don't rely on the user typing a date; the box cannot be typed into.
