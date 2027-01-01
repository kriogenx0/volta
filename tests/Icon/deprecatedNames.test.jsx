import fs from 'fs';
import path from 'path';
import { render } from '@testing-library/react';

import Icon from '../../components/Icon/Icon';
import deprecatedNames, { filledNames } from '../../components/Icon/deprecatedNames';
import lucideIcons from '../../components/Icon/lucideIcons';

let warn;
let error;

beforeEach(() => {
  Icon.resetDeprecationWarnings();
  warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
  error = jest.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  warn.mockRestore();
  error.mockRestore();
});

const pairs = Object.entries(deprecatedNames);
const shapes = (container) => container.querySelector('svg').innerHTML;

describe('the icon names from before Lucide', () => {
  it.each(pairs)('%s draws the same icon as %s, and says so', (old, name) => {
    const { container: before } = render(<Icon type={old} />);
    expect(warn).toHaveBeenCalledTimes(1);
    expect(warn.mock.calls[0][0]).toContain(`type="${old}" is deprecated`);
    expect(warn.mock.calls[0][0]).toContain(`use type="${name}"`);

    const { container: after } = render(<Icon type={name} />);
    expect(shapes(before)).toBe(shapes(after));
    expect(warn).toHaveBeenCalledTimes(1);
    expect(error).not.toHaveBeenCalled();
  });

  it('warns once for each name, however often it is drawn', () => {
    render(<><Icon type="xmark" /><Icon type="xmark" /><Icon type="gear" /></>);
    expect(warn).toHaveBeenCalledTimes(2);
  });

  it('keeps the old name on the element, for apps that style or find it by that', () => {
    const { container } = render(<Icon type="xmark" />);
    expect(container.querySelector('i')).toHaveClass('icon-svg', 'icon-xmark');
    expect(container.querySelector('i')).toHaveAttribute('data-type', 'xmark');
  });

  it.each(filledNames)('keeps %s solid, unless told otherwise', (old) => {
    const { container } = render(<Icon type={old} />);
    expect(container.querySelector('svg')).toHaveAttribute('fill', 'currentColor');
    expect(warn.mock.calls[0][0]).toContain('with fill');

    const { container: outline } = render(<Icon type={old} fill={false} />);
    expect(outline.querySelector('svg')).toHaveAttribute('fill', 'none');
  });

  it('never takes a name that is current', () => {
    expect(pairs.filter(([old]) => Object.hasOwn(lucideIcons, old))).toEqual([]);
    expect(filledNames.filter((old) => !Object.hasOwn(deprecatedNames, old))).toEqual([]);
  });

  it('is listed in full in the README, next to the name to use', () => {
    const readme = fs.readFileSync(path.join(__dirname, '../../components/Icon/README.md'), 'utf8');
    const rows = readme.split('\n').filter((line) => line.startsWith('| `'));
    const missing = pairs.filter(([old, name]) => !rows.some((row) => {
      const [, olds, current] = row.split('|');
      return olds.includes(`\`${old}\``) && current.includes(`\`${name}\``);
    }));
    expect(missing).toEqual([]);
  });
});
