import { createElement } from 'react';
import PropTypes from 'prop-types';

import deprecatedNames, { filledNames } from './deprecatedNames';
import lucideIcons from './lucideIcons';
import './Icon.scss';

// Each deprecated name warns once, saying what to use instead. Not gated on NODE_ENV,
// for the reason in Button.jsx.
const warned = new Set();

const currentName = (type) => {
  if (!Object.hasOwn(deprecatedNames, type)) return type;
  const name = deprecatedNames[type];
  if (!warned.has(type)) {
    warned.add(type);
    const fill = filledNames.includes(type) ? ' with fill' : '';
    console.warn(`Icon: type="${type}" is deprecated and will be removed in the next major version of Volta; use type="${name}"${fill}.`);
  }
  return name;
};

// An icon drawn as inline SVG from Lucide, so it needs no font. `type` is a name from
// lucideIcons.js, or any Lucide icon node imported from 'lucide'.
// The names from before Lucide (deprecatedNames.js) still work, with a warning.
const Icon = ({ type, className, size, fill: fillProp, ...otherProps }) => {
  const named = typeof type === 'string';
  const node = named ? lucideIcons[currentName(type)] : type;
  const fill = fillProp ?? (named && filledNames.includes(type));

  if (!Array.isArray(node)) console.warn('Icon type not recognized. type: ' + type);

  const clsName = 'volta-icon icon' +
    (node ? ' icon-svg' : '') +
    (fill ? ' icon--fill' : '') +
    (className ? ' ' + className : '') +
    (named ? ` icon-${type}` : '') +
    (size ? ` icon-${size}` : '')
  ;

  return (
    <i className={clsName} data-type={named ? type : undefined} {...otherProps}>
      {Array.isArray(node) && (
        <svg viewBox="0 0 24 24" fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
          {node.map(([tag, attrs], index) => createElement(tag, { key: index, ...attrs }))}
        </svg>
      )}
    </i>
  );
};

// Forget which deprecations have been reported, so each warns again (for tests).
Icon.resetDeprecationWarnings = () => warned.clear();

Icon.sizes = ['small'];

Icon.propTypes = {
  className: PropTypes.string,
  type: PropTypes.oneOfType([
    PropTypes.oneOf(Object.keys(lucideIcons)),
    // Deprecated: use the Lucide name
    PropTypes.oneOf(Object.keys(deprecatedNames)),
    PropTypes.array
  ]).isRequired,
  size: PropTypes.oneOf(Icon.sizes),
  // Fills the shape in the text colour; for solid outlines such as circle or star
  fill: PropTypes.bool
};

export default Icon;
