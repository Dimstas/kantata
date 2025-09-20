import React from 'react'
import WeightSelector from '../weight-selector/WeightSelector'
import './orderForm.css'
import Input from '../inputs/textInput/TextInput'
import PhoneInput from '../inputs/phone-input/PhoneInput'
const OrderForm = () => {
  return (
    <section className='order-form'>
      <div className="container order-form-container">
        <div className="order-form-container">
            <div className="title order-form-title">
                Закажите сейчас
            </div>
            <div className="order-form-inputs">
                    {/* <input className='order-form-input' type="text" id="name" name="name" placeholder="Ваше имя"></input> */}
                    {/* <input className='order-form-input' type="tel" id="phone" name="phone" placeholder="+7 (___) ___-__-__"></input> */}
                    <Input placeholder='Ваше имя' id="name" />
                    <PhoneInput />
                    <WeightSelector />
            </div>
            <button className="button order-form-button">
                    Оформить заказ
            </button>
        </div>
      </div>
    </section>
  )
}

export default OrderForm
