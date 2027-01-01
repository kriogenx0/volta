// The spacing steps shown on the Layout page. The rules behind them are in
// docs/project/design-system.md, "Spacing rules"; tests/spacingRules.test.js
// keeps the two and the --v-space-* tokens in step.
export const spacingSteps = [
  { token: '--v-space-1', px: 4, use: 'Parts of one thing: a label and its control, a control and its hint or error, a heading and its subtitle' },
  { token: '--v-space-2', px: 8, use: 'Things used together: an icon and its text, buttons in a row; top and bottom padding in controls and list rows' },
  { token: '--v-space-3', px: 12, use: 'Left and right padding in controls and list rows; the least space between content and the screen edge' },
  { token: '--v-space-4', px: 16, use: 'Separate items: fields in a form, cards in a grid; padding in cards and panels; page edges on a phone' },
  { token: '--v-space-5', px: 24, use: 'Groups of items; padding in modals and drawers' },
  { token: '--v-space-6', px: 32, use: 'Sections of a page; page edges on a desktop' },
];
