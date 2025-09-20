import React from 'react'
import { useState } from 'react';
import './textInput.css'
const Input = ({placeholder, id}) => {
     const [isFocused, setIsFocused] = useState(false);
  const [inputValue, setInputValue] = useState('');

  const handleFocus = () => setIsFocused(true);
  const handleBlur = () => setIsFocused(false);

  const handleChange = (e) => {
    setInputValue(e.target.value);
  };

  const shouldShowLabel = isFocused || !inputValue;

  return (
    <div className="input-container">
      <input
        type="text"
        id={id}
        className={`input ${isFocused ? '' : 'unfocused'}`}
         onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleChange}
        value={inputValue}
      />
      {shouldShowLabel && (
        <label htmlFor={id} className="label">
          {placeholder}
        </label>
      )}
    </div>
  );
 }

export default Input
