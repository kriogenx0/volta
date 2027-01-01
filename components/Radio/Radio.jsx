import { forwardRef } from 'react';
import PropTypes from 'prop-types';

import "./Radio.scss";

// `bare` draws only the button, for a label the app writes around it
// (<label><Radio bare name="size" /> Large</label>).
const Radio = forwardRef(function Radio({ title, disabled, bare = false, className, ...props }, ref) {
  if (bare) {
    return <input ref={ref} type="radio" className={`volta-radio_button${className ? ` ${className}` : ''}`} disabled={disabled} {...props} />;
  }
  return (
    <label className={`volta-radio${disabled ? ' radio-disabled' : ''}`} title={title}>
      <input
        ref={ref}
        type="radio"
        disabled={disabled}
        {...props}
      />
      <span>{title}</span>
    </label>
  );
});

Radio.propTypes = {
  title: PropTypes.string,
  disabled: PropTypes.bool,
  bare: PropTypes.bool,
  className: PropTypes.string
};

export default Radio;
