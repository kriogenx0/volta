const fs = require('fs');
const path = require('path');
const { spacingSteps } = require('../styleguide/views/Layout/spacing');

// The spacing steps are written down in three places: the tokens, the rules for
// whoever writes UI (docs/project/design-system.md) and the styleguide's Layout page.

const ROOT = path.join(__dirname, '..');
const { tokens } = JSON.parse(fs.readFileSync(path.join(ROOT, 'styles', 'tokens.json'), 'utf8'));
const DESIGN_SYSTEM = fs.readFileSync(path.join(ROOT, 'docs', 'project', 'design-system.md'), 'utf8');

describe('spacing steps on the Layout page', () => {
  it('are every --v-space-* token, at its real size', () => {
    const fromTokens = Object.entries(tokens)
      .filter(([name]) => name.startsWith('--v-space-'))
      .map(([name, { light }]) => [name, light]);
    expect(spacingSteps.map(({ token, px }) => [token, `${px}px`])).toEqual(fromTokens);
  });

  it('match the table in the design system rules', () => {
    const rows = [...DESIGN_SYSTEM.matchAll(/^\| `(--v-space-\d)` \| (\d+)px \| (.+) \|$/gm)]
      .map(([, token, px, use]) => ({ token, px: Number(px), use }));
    expect(rows).toEqual(spacingSteps);
  });
});
