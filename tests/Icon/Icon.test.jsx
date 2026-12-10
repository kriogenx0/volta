import fs from 'fs';
import path from 'path';
import { render } from '@testing-library/react';
import { Rocket } from 'lucide';

import Icon from '../../components/Icon/Icon';
import lucideIcons, { aliasesOf, iconNames } from '../../components/Icon/lucideIcons';

const types = Object.keys(lucideIcons);

describe('Icon', () => {
  it.each(types)('draws %s as an inline Lucide SVG in the text colour', (type) => {
    const { container } = render(<Icon type={type} />);
    const icon = container.querySelector('i');
    expect(icon).toHaveClass('volta-icon', 'icon', 'icon-svg', `icon-${type}`);
    expect(icon).toHaveAttribute('data-type', type);

    const svg = icon.querySelector('svg');
    expect(svg).toHaveAttribute('viewBox', '0 0 24 24');
    expect(svg).toHaveAttribute('stroke', 'currentColor');
    expect(svg).toHaveAttribute('fill', 'none');
    expect(svg.children).toHaveLength(lucideIcons[type].length);
  });

  it.each(types)('keeps the glyph of %s out of the accessibility tree and out of the tab order', (type) => {
    const { container } = render(<Icon type={type} />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('aria-hidden', 'true');
    expect(svg).toHaveAttribute('focusable', 'false');
  });

  it('has the icons the library itself uses', () => {
    ['x', 'chevron-down', 'ellipsis', 'menu', 'circle', 'circle-check', 'circle-x', 'circle-alert', 'info',
      'triangle-alert', 'circle-arrow-up', 'circle-chevron-left', 'circle-question-mark', 'clipboard-list',
      'fold-vertical', 'unfold-vertical', 'folder', 'file', 'image', 'video', 'video-off', 'volume-2',
      'trash', 'spinner', 'cloud-upload', 'plus', 'minus']
      .forEach((type) => expect(types).toContain(type));
  });

  it('draws any Lucide icon node it is given', () => {
    const { container } = render(<Icon type={Rocket} />);
    const icon = container.querySelector('i');
    expect(icon).toHaveClass('icon-svg');
    expect(icon).not.toHaveAttribute('data-type');
    expect(icon.querySelector('svg').children).toHaveLength(Rocket.length);
  });

  it('fills a solid outline with fill', () => {
    const { container } = render(<Icon type="circle" fill />);
    expect(container.querySelector('i')).toHaveClass('icon--fill');
    expect(container.querySelector('svg')).toHaveAttribute('fill', 'currentColor');
  });

  it('passes other attributes through, so a caller can hide it or label it', () => {
    const { container } = render(<Icon type="circle-check" aria-hidden="true" className="extra" />);
    const icon = container.querySelector('i');
    expect(icon).toHaveAttribute('aria-hidden', 'true');
    expect(icon).toHaveClass('extra');
  });

  it('takes the small size', () => {
    const { container } = render(<Icon type="trash" size="small" />);
    expect(container.querySelector('i')).toHaveClass('icon-small');
  });

  it('warns about a type it does not know, and draws nothing', () => {
    const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
    const { container } = render(<Icon type="no-such-icon" />);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('Icon type not recognized'));
    expect(container.querySelector('svg')).toBeNull();
    warn.mockRestore();
  });

  it('lists each icon once for a grid, with the aliases sharing a drawing', () => {
    expect(iconNames.length).toBeGreaterThan(40);
    expect(new Set(iconNames).size).toBe(iconNames.length);
    expect(lucideIcons.close).toBe(lucideIcons.x);
    expect(lucideIcons.spinner).toBe(lucideIcons['loader-circle']);
    expect(aliasesOf('x')).toEqual(['close']);
  });

  it('uses no icon font', () => {
    const scss = fs.readFileSync(path.join(__dirname, '../../components/Icon/Icon.scss'), 'utf8');
    expect(scss).not.toMatch(/font-family/);
  });
});
