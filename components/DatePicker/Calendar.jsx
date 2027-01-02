import { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { format as formatDate, startOfDay, endOfDay } from 'date-fns';

import { isDate } from '../../util/dateTimeUtils';
import Button from '../Button/Button';
import NativeSelect from '../NativeSelect/NativeSelect';
import Dater from '../../util/Dater';

import './Calendar.scss';
import { map } from '../../util/collection';
import range from '../../util/range';

// The years offered when minDate and maxDate don't limit them: a century back (for birthdays) and 20 ahead
const YEARS_BACK = 100;
const YEARS_AHEAD = 20;

// Sunday first, matching the blank cells before the 1st
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const sameDay = (a, b) => Boolean(a && b)
  && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();

// One month at a time, with a year list to jump to another year. `date` picks the month shown first and the highlighted
// day (no day is highlighted without one); minDate and maxDate, whole days
// inclusive, grey out the days outside them. Choosing a day calls
// onDateSelect with a Date for it.
// The arrow keys, Home, End, Page Up and Page Down move between days (into the next or
// previous month when they run off the one shown); one day at a time takes Tab focus.
// With showToday a "Today" button under the grid chooses today.
const Calendar = ({ date, minDate, maxDate, onDateSelect, showToday = false }) => {
  const [dater, setDater] = useState(() => new Dater(isDate(date) ? date : null));
  const [selected, setSelected] = useState(() => (isDate(date) ? new Date(date.getTime()) : null));

  // Follow a new `date` from the parent, but not on the first render
  const startTime = isDate(date) ? date.getTime() : null;
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    setDater(new Dater(startTime));
    setSelected(startTime === null ? null : new Date(startTime));
  }, [startTime]);

  // The day that takes Tab focus (and the one the arrow keys move from): the chosen day
  // when it is in the month shown, otherwise the 1st. moveFocus asks for it to be focused
  // once the month it is in has rendered.
  const [focusDay, setFocusDay] = useState(null);
  const moveFocus = useRef(false);
  const gridRef = useRef(null);
  const shownMonth = (day) => Boolean(day) && day.getFullYear() === dater.year() && day.getMonth() === dater.month() - 1;
  const tabDay = shownMonth(focusDay) ? focusDay.getDate() : (shownMonth(selected) ? selected.getDate() : 1);

  useEffect(() => {
    if (!moveFocus.current || !gridRef.current) return;
    moveFocus.current = false;
    gridRef.current.querySelector(`[data-day="${tabDay}"]`)?.focus();
  });

  const isOutOfRange = (candidate) => Boolean(
    (isDate(minDate) && candidate < startOfDay(minDate)) || (isDate(maxDate) && candidate > endOfDay(maxDate))
  );

  // Each move makes a new Dater (they mutate), so React sees it change
  const handlePreviousClick = () => setDater(dater.clone().previousMonth());
  const handleNextClick = () => setDater(dater.clone().nextMonth());
  const handleMonthClick = () => setDater(new Dater());

  // Jump to a year, keeping the month shown
  const handleYearChange = (event) => setDater(new Dater(new Date(Number(event.target.value), dater.month() - 1, 1)));

  // The years in the list: those between minDate and maxDate, or around today, and always the one shown
  const thisYear = new Date().getFullYear();
  const firstYear = Math.min(isDate(minDate) ? minDate.getFullYear() : thisYear - YEARS_BACK, dater.year());
  const lastYear = Math.max(isDate(maxDate) ? maxDate.getFullYear() : thisYear + YEARS_AHEAD, dater.year());
  const yearOptions = range(firstYear, lastYear + 1).map((year) => ({ value: year, label: String(year) }));

  const selectDay = (dayNumber) => {
    const nextDater = dater.clone().day(dayNumber);
    const selectedDate = nextDater.cloneDate();

    if (isOutOfRange(selectedDate)) return;

    setDater(nextDater);
    setSelected(selectedDate);

    if (onDateSelect) {
      onDateSelect(selectedDate);
    }
  };

  const handleKeyDown = (event) => {
    const from = new Date(dater.year(), dater.month() - 1, tabDay);
    const addDays = (n) => new Date(from.getFullYear(), from.getMonth(), from.getDate() + n);
    const addMonths = (n) => {
      const lastDay = new Date(from.getFullYear(), from.getMonth() + n + 1, 0).getDate();
      return new Date(from.getFullYear(), from.getMonth() + n, Math.min(from.getDate(), lastDay));
    };
    const moves = {
      ArrowLeft: () => addDays(-1),
      ArrowRight: () => addDays(1),
      ArrowUp: () => addDays(-7),
      ArrowDown: () => addDays(7),
      Home: () => addDays(-from.getDay()),
      End: () => addDays(6 - from.getDay()),
      PageUp: () => addMonths(-1),
      PageDown: () => addMonths(1)
    };
    if (!moves[event.key]) return;

    event.preventDefault();
    const target = moves[event.key]();
    if (isOutOfRange(target)) return;
    moveFocus.current = true;
    setFocusDay(target);
    if (!shownMonth(target)) setDater(new Dater(new Date(target.getFullYear(), target.getMonth(), 1)));
  };

  const today = startOfDay(new Date());
  const selectToday = () => {
    if (isOutOfRange(today)) return;
    setDater(new Dater(today));
    setSelected(today);
    if (onDateSelect) onDateSelect(new Date(today.getTime()));
  };

  const renderCalendarMonth = () => {
    const days = [];

    const firstDayOfWeek = dater.clone().firstDayOfMonth().dayOfWeek();
    const daysInMonth = dater.daysInMonth();

    // POPULATE PREVIOUS DAYS
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push({ value: null });
    }

    // POPULATE MONTH DAYS
    for (let i = 1; i <= daysInMonth; i++) {
      const candidate = dater.clone().day(i).cloneDate();
      days.push({
        value: i,
        disabled: isOutOfRange(candidate),
        current: sameDay(candidate, selected),
        label: formatDate(candidate, 'MMMM d, yyyy')
      });
    }

    return map(days, (day, i) => {
      // Blank cells before the 1st only keep the weeks lined up
      if (!day.value) {
        return <div className="calendar-day day-blank" key={`blank-${i}`} aria-hidden="true" />;
      }

      return (
        <button
          type="button"
          className={`calendar-day ${day.disabled ? 'day-disabled' : 'day-active'}${day.current ? ' day-current' : ''}`}
          key={`day-${day.value}`}
          aria-label={day.label}
          aria-pressed={day.current}
          disabled={day.disabled}
          data-day={day.value}
          tabIndex={day.value === tabDay ? 0 : -1}
          onClick={() => selectDay(day.value)}
        >
          {day.value}
        </button>
      );
    });
  };

  return (
    <div className='volta-date_picker_calendar'>
      <div>
        <Button className='cal-prev' size='small' aria-label='Previous month' disabled={isDate(minDate) && new Date(dater.year(), dater.month() - 1, 1) <= startOfDay(minDate)} onClick={handlePreviousClick}>
          &larr;
        </Button>
        <Button className='cal-next' size='small' aria-label='Next month' disabled={isDate(maxDate) && new Date(dater.year(), dater.month(), 1) > endOfDay(maxDate)} onClick={handleNextClick}>
          &rarr;
        </Button>
        <Button className='cal-month' variant='link' size='small' title='Show the current month' onClick={handleMonthClick}>
          {dater.monthName().substr(0, 3)}
        </Button>
        <span className='cal-year'>
          <NativeSelect
            aria-label='Year'
            fieldSize='sm'
            value={dater.year()}
            options={yearOptions}
            onChange={handleYearChange}
          />
        </span>
      </div>
      <div className='calendar-weekdays' aria-hidden='true'>
        {WEEKDAYS.map((name) => <abbr key={name} title={name}>{name[0]}</abbr>)}
      </div>
      <div className='calendar-grid' ref={gridRef} onKeyDown={handleKeyDown}>
        {renderCalendarMonth()}
      </div>
      {showToday && (
        <div className='calendar-footer'>
          <Button variant='link' size='small' disabled={isOutOfRange(today)} onClick={selectToday}>Today</Button>
        </div>
      )}
    </div>
  );
};

Calendar.propTypes = {
  date: PropTypes.instanceOf(Date),
  minDate: PropTypes.instanceOf(Date),
  maxDate: PropTypes.instanceOf(Date),
  onDateSelect: PropTypes.func,
  // A "Today" button under the grid that chooses today
  showToday: PropTypes.bool,
};

export default Calendar;
