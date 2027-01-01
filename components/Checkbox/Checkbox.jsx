import { forwardRef } from 'react';
import PropTypes from 'prop-types';

import { useFieldControl } from '../Field/fieldContext';

import "./Checkbox.scss";

// Inside a Field it takes the Field's id, hint and error as well. `bare` draws only the
// box, for a label the app writes around it (<label><Checkbox bare /> Text</label>).
const Checkbox = forwardRef(function Checkbox({ label, disabled, bare = false, className, ...props }, ref) {
  const inField = useFieldControl({ id: props.id, 'aria-describedby': props['aria-describedby'], 'aria-invalid': props['aria-invalid'] });
  if (bare) {
    return <input ref={ref} type="checkbox" className={`volta-checkbox_box${className ? ` ${className}` : ''}`} disabled={disabled} {...props} {...inField} />;
  }
  return (
    <label className={`volta-checkbox${disabled ? ' checkbox-disabled' : ''}`} title={label}>
      <input
        ref={ref}
        type="checkbox"
        disabled={disabled}
        {...props}
        {...inField}
      />
      <span>{label}</span>
    </label>
  );
});

Checkbox.propTypes = {
  label: PropTypes.string,
  disabled: PropTypes.bool,
  bare: PropTypes.bool,
  className: PropTypes.string
};

export default Checkbox;
