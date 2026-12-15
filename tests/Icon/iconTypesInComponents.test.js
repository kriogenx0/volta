const fs = require('fs');
const path = require('path');

import svgIcons from '../../components/Icon/svgIcons';

// Every icon a component draws must be an inline SVG: the "Volta Icons" and SF Symbols
// fonts aren't shipped, so a type with only a font glyph draws nothing on most devices.
//
// This reads the component sources for the types they pass to <Icon> and for the icon
// tables that feed it, so a new icon that has no drawing fails here, naming the file.
// It sees string literals only; a type built at run time is not found.

const COMPONENTS = path.join(__dirname, '..', '..', 'components');

const sourceFiles = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
  const full = path.join(dir, entry.name);
  if (entry.isDirectory()) return ['compiled', 'Icon'].includes(entry.name) ? [] : sourceFiles(full);
  return /\.jsx?$/.test(entry.name) ? [full] : [];
});

const literals = (text) => [...text.matchAll(/'([^']+)'|"([^"]+)"/g)].map(([, single, double]) => single || double);

// [type, file] for each icon type the components name
const used = sourceFiles(COMPONENTS).flatMap((file) => {
  const text = fs.readFileSync(file, 'utf8').replace(/^\s*\/\/.*$/gm, '');
  const rel = path.relative(COMPONENTS, file);
  const found = [];
  // <Icon type="x" />, <Icon type='x' />, <Icon type={cond ? 'x' : 'y'} />
  [...text.matchAll(/<Icon\b[^>]*?\btype=(?:"([^"]+)"|'([^']+)'|\{([^}]*)\})/g)].forEach(([, double, single, expression]) => {
    found.push(...(expression !== undefined ? literals(expression) : [double || single]));
  });
  // icon: 'x' in a table of variants (Message, Badge)
  [...text.matchAll(/\bicon:\s*['"]([^'"]+)['"]/g)].forEach(([, type]) => found.push(type));
  // const VARIANT_ICONS = { ... } and const FILE_ICONS = { ... }
  [...text.matchAll(/\b[A-Z_]*ICONS\s*=\s*\{([^}]*)\}/g)].forEach(([, body]) => {
    [...body.matchAll(/:\s*['"]([^'"]+)['"]/g)].forEach(([, type]) => found.push(type));
  });
  return found.map((type) => [type, rel]);
});

describe('the icons components use', () => {
  it('finds the icons the components draw', () => {
    const types = used.map(([type]) => type);
    expect(types).toEqual(expect.arrayContaining(['xmark', 'chevron.down', 'ellipsis', 'trash', 'video-camera', 'exclamationsolid']));
    expect(used.length).toBeGreaterThan(25);
  });

  it.each(used)('%s has an SVG drawing (used in %s)', (type) => {
    expect(Object.keys(svgIcons)).toContain(type);
  });
});
