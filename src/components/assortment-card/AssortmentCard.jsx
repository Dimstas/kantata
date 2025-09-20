import React from 'react'
import './assortmentCard.css'
const AssortmentCard = ({image, descr, price} ) => {
  return (
    <div className='assortment-card'>
            <img src={image} alt="" className="assortment-image" />
            <div className="description assortment-card-descr">
                {descr}
            </div>
            <div className="assortment-card-footer">
            <div className="assortment-card-price">
                {price}
            </div>
            <button className="assortment-card-order-button">
                Заказать
            </button>
            </div>
    </div>
  )
}

export default AssortmentCard
