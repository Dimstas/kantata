import React from 'react'
import './weightSelector.css'
import { useState } from 'react'
const WeightSelector = () => {

    const options = [
        {value:1 ,label: '50 г'},
        {value:2 ,label: '100 г'},
        {value:3 ,label: '200 г'}
    ]
     const [activeButton, setActiveButton] = useState(options[0].value);  

  const handleButtonClick = (value) => {
    setActiveButton(value);  
  };
  return (
    <div className='weight-selector'>
      <button
       key={options[0].value}
           className={`weight-selector-button ${activeButton === options[0].value ? 'weight-selector-button-active' : ''}`}
          onClick={() => handleButtonClick(options[0].value)}>
       {options[0].label}
       </button>
      <button
       key={options[1].value}
           className={`weight-selector-button ${activeButton === options[1].value ? 'weight-selector-button-active' : ''}`}
          onClick={() => handleButtonClick(options[1].value)}>
       {options[1].label}
       </button>
      <button
       key={options[2].value}
           className={`weight-selector-button ${activeButton === options[2].value ? 'weight-selector-button-active' : ''}`}
          onClick={() => handleButtonClick(options[2].value)}>
       {options[2].label}
       </button>
    </div>
  )
}

export default WeightSelector
