import { useId, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { format as formatDate, parse as parseDate, isValid, startOfDay, endOfDay } from 'date-fns';

import { toQaId } from '../../util/formats';
import { dateFormat, isDate } from '../../util/dateTimeUtils';
import Dropdown from '../Dropdown';
import Readonly from './Readonly';
import TextBox from '../TextBox/TextBox';
import CalendarMini from './CalendarMini';

import './DatePicker.scss';

// Typed text -> a Date: M/D/YYYY (or - or . between, and a two-digit year means 20xx),
// YYYY-MM-DD, or the picker's own format. Anything else is null.
const parseTyped = (text, format) => {
  const mdy = text.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{2}|\d{4})$/);
  const iso = text.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  let date = null;
  if (mdy) {
    const year = mdy[3].length === 2 ? 2000 + Number(mdy[3]) : Number(mdy[3]);
    date = new Date(year, Number(mdy[1]) - 1, Number(mdy[2]));
    if (date.getMonth() !== Number(mdy[1]) - 1) return null; // 2/31 rolled into March
  } else if (iso) {
    date = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
    if (date.getMonth() !== Number(iso[2]) - 1) return null;
  } else {
    date = parseDate(text, format, new Date());
  }
  return isValid(date) ? date : null;
};

const DatePicker = ({
  'data-qa-id': parentQaId,
  className = '',
  defaultValue = null,
  disabled,
  format = dateFormat,
  maxDate,
  minDate,
  onChange,
  readonly,
  required,
  typeable = false,
  clearable = false,
  showToday = false,
  parseDate: parseText = null,
  value: controlledValue,
  ...inputProps
}) => {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const value = controlledValue === undefined ? internalValue : controlledValue;
  const qaId = toQaId({ parentId: parentQaId, componentId: 'DatePicker' });
  const displayValue = isDate(value) ? formatDate(value, format) : '';
  // Typed text while the user is typing (null when the box just shows the date), and
  // the message when it couldn't be used
  const [typed, setTyped] = useState(null);
  const [typeError, setTypeError] = useState(null);
  const generatedId = useId();
  const fieldId = inputProps.id || generatedId;
  // Focus handed back to the box after a choice shouldn't open the calendar again
  const skipOpen = useRef(false);

  if (readonly) {
    return (
      <Readonly data-qa-id={qaId} className={`volta-date_input ${className}`.trim()}>
        {displayValue}
      </Readonly>
    );
  }

  const report = (date) => {
    if (controlledValue === undefined) setInternalValue(date);
    onChange?.(date);
  };

  const focusBox = () => {
    skipOpen.current = true;
    document.getElementById(fieldId)?.focus();
    skipOpen.current = false;
  };

  const selectDate = (date) => {
    report(date);
    setTyped(null);
    setTypeError(null);
    setOpen(false);
    if (typeable) focusBox();
  };

  // Typed text is used on Enter, on leaving the box and when the calendar closes.
  // Blank clears the date (with clearable); text that isn't a date, or is outside
  // minDate and maxDate, puts the date back and says why.
  const commitTyped = () => {
    if (typed === null) return;
    const text = typed.trim();
    setTyped(null);
    if (!text) {
      if (clearable && isDate(value)) report(null);
      return;
    }
    const date = parseText ? parseText(text) : parseTyped(text, format);
    const outside = date && ((isDate(minDate) && date < startOfDay(minDate)) || (isDate(maxDate) && date > endOfDay(maxDate)));
    if (!date || outside) {
      setTypeError(isDate(minDate) || isDate(maxDate) ? 'Pick a date in the allowed range' : 'Try a date like 9/25/2026');
      return;
    }
    if (!isDate(value) || date.getTime() !== value.getTime()) report(date);
  };

  const handleKeyDown = (event) => {
    inputProps.onKeyDown?.(event);
    if (event.key === 'Enter') {
      event.preventDefault();
      commitTyped();
      setOpen(false);
    } else if (event.key === 'Escape') {
      setTyped(null);
      setTypeError(null);
    } else if (event.key === 'ArrowDown' && !open) {
      event.preventDefault();
      setOpen(true);
    }
  };

  const clear = () => {
    selectDate(null);
  };

  const openOnFocus = () => !disabled && !skipOpen.current && setOpen(true);

  const input = (
    <TextBox
      {...inputProps}
      id={typeable ? fieldId : inputProps.id}
      className="volta-date_input"
      data-qa-id={qaId}
      disabled={disabled}
      required={required}
      readOnly={!typeable}
      autoComplete={typeable ? 'off' : inputProps.autoComplete}
      value={typed === null ? displayValue : typed}
      error={typeError || inputProps.error}
      onChange={typeable ? (event) => { setTyped(event.target.value); setTypeError(null); } : undefined}
      onKeyDown={typeable ? handleKeyDown : inputProps.onKeyDown}
      onBlur={typeable ? (event) => { inputProps.onBlur?.(event); commitTyped(); } : inputProps.onBlur}
      onClick={() => !disabled && setOpen(true)}
      onFocus={openOnFocus}
      aria-haspopup="dialog"
      aria-expanded={open}
    />
  );

  return (
    // ironyoung-compat: c-date_picker is the class name its own view-level scss targets directly.
    <Dropdown
      buttonComponent={clearable && isDate(value) && !disabled ? (
        <span className='date_picker-field'>
          {input}
          <button type='button' className='date_picker-clear' aria-label='Clear date' title='Clear date' onClick={clear}>
            &times;
          </button>
        </span>
      ) : input}
      className={`volta-date_picker c-date_picker${typeable ? ' volta-date_picker--typeable' : ''} ${className}`.trim()}
      open={open}
      onClose={() => { if (typeable) commitTyped(); setOpen(false); }}
      // A typed-in picker closes on a click anywhere else instead, so the click still lands
      showOverlay={open && !typeable}
    >
      {/* A click inside doesn't close the dropdown; only choosing a date does
          (selectDate), so paging through months keeps the calendar open. */}
      <CalendarMini
        date={value}
        minDate={minDate}
        maxDate={maxDate}
        onDateSelect={selectDate}
        showToday={showToday}
      />
    </Dropdown>
  );
};

DatePicker.propTypes = {
  'data-qa-id': PropTypes.string,
  className: PropTypes.string,
  defaultValue: PropTypes.instanceOf(Date),
  disabled: PropTypes.bool,
  format: PropTypes.string,
  maxDate: PropTypes.instanceOf(Date),
  minDate: PropTypes.instanceOf(Date),
  onChange: PropTypes.func,
  readonly: PropTypes.bool,
  required: PropTypes.bool,
  value: PropTypes.instanceOf(Date),
  // The user can type a date (M/D/YYYY, YYYY-MM-DD or the format); used on Enter or on leaving the box
  typeable: PropTypes.bool,
  // An × that empties the field (onChange(null)); with typeable, clearing the text does too
  clearable: PropTypes.bool,
  // A "Today" button under the calendar
  showToday: PropTypes.bool,
  // With typeable: (text) => Date or null, to read typed text your own way
  parseDate: PropTypes.func,
};

// DateInput is another name for DatePicker, kept for existing callers.
const DateInput = DatePicker;

export { DatePicker, DateInput };
export default DatePicker;
