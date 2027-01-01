import { useState } from 'react';
import PropTypes from 'prop-types';

import Dropdown from '../Dropdown';
import DropdownListItem from './DropdownListItem';

import './DropdownList.scss';
import { map } from '../../util/collection';

const DropdownList = ({
    items, // deprecated
    onSelect,
    onToggle,
    options,
    placeholder = 'Select an option',
    selectedOption,
    setPlaceholder = true,
    buttonComponent,
    open,
    optionStyle,
    className
  }) => {

  // Automanage open state unless the parent controls it with `open`
  const [openState, setOpenState] = useState(false);
  const managed = typeof open == 'undefined';
  const isOpen = managed ? openState : open;
  const setOpen = managed ? setOpenState : () => {};

  if (!options && items) {
    console.warn("DropdownList no longer accepts 'items'. Please use 'options' instead.");
    options = items;
  }

  // Selected Option
  /*
  if (typeof selectedOption != 'undefined') {
    forEach(options, option => {
      if (option === selectedOption) {
        setSelectedOption(option);
        return false;
      }
    });
  } else if (typeof value !== 'undefined') { // deprecate this
    forEach(options, option => {
      if (typeof(option.value) != 'undefined' && option.value == value) {
        setSelectedOption(option);
        return false;
      }
    });
  }
  */

  const handleButtonClick = () => {
    const o = !isOpen;
    setOpen(o);
    onToggle && onToggle(o);
  };

  // Choosing an option closes the list and says so: Dropdown no longer closes on
  // every click inside, and onToggle reports every change.
  const handleOptionSelect = (option, index) => {
    onSelect && onSelect(option, index);
    // setSelectedOption(option);
    setOpen(false);
    onToggle && onToggle(false);
    option.action && option.action();
  };

  let dropdownLabel = placeholder;
  const dropdownListItems = map(options, (option, index) => (
    <DropdownListItem
      key={index}
      role="option"
      onSelect={ handleOptionSelect.bind(null, option, index) }
      isActive={selectedOption === option}
      label={option.label}
      style={optionStyle && optionStyle(option)}
    />
  ));

  if (!dropdownListItems.length) {
    dropdownListItems.push(
      <DropdownListItem
        key={0}
        role="option"
        disabled={true}
        label="No options available."
      />
    );
  }

  if (selectedOption && setPlaceholder) {
    dropdownLabel = selectedOption.label;
  }

  return (
    <Dropdown
      className={`volta-dropdown_list${className ? ` ${className}` : ''}`}
      label={dropdownLabel}
      open={isOpen}
      onClick={handleButtonClick}
      onClose={handleButtonClick}
      buttonComponent={buttonComponent}
    >
      <div role="listbox">
        {dropdownListItems}
      </div>
    </Dropdown>
  );

}

const optionShape = PropTypes.shape({
  label: PropTypes.string,
  value: PropTypes.any,
  action: PropTypes.func
});

DropdownList.propTypes = {
  buttonComponent: PropTypes.element,
  // More classes on the root, after volta-dropdown and volta-dropdown_list
  className: PropTypes.string,
  items: PropTypes.arrayOf(optionShape), // deprecated, use options
  onSelect: PropTypes.func,
  onToggle: PropTypes.func,
  // When `open` is a bool the parent controls the list (onToggle reports every
  // change); when it is left out the list opens and closes itself.
  open: PropTypes.bool,
  options: PropTypes.arrayOf(optionShape),
  // (option) => inline style for that option, such as a font name in its own font
  optionStyle: PropTypes.func,
  placeholder: PropTypes.string,
  selectedOption: optionShape,
  setPlaceholder: PropTypes.bool
};

export default DropdownList;
