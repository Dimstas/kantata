import React, { useState } from 'react';
import './phoneInput.css'; 

function PhoneInput() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isValid, setIsValid] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (event) => {
    const value = event.target.value;
    setPhoneNumber(value);

     const isValidFormat = /^\d{11}$|^\+\d{11}$/.test(value);
 
      if (value === '') {
      setIsValid(true);
      setErrorMessage('');
      return;
    }
    if (isValidFormat) {
      setIsValid(true);
      setErrorMessage('');
    } else {
      setIsValid(false);
      setErrorMessage('Неправильно набран номер');
    }
  };

  return (
    <div className="phone-input-container">
      <input
        type="tel"
        className={`phone-input ${!isValid ? 'invalid' : ''}`}
        placeholder="+7 (900) 000-00-00"
        value={phoneNumber}
        onChange={handleInputChange}
      />
      {!isValid && <div className="description phone-input-error-message">{errorMessage}</div>}
    </div>
  );
}

export default PhoneInput;