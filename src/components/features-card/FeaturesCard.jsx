import React from 'react'
import './featuresCard.css'

const FeaturesCard = ({image,title,descr}) => {
  return (
    <div className='features-card'>
        <img src={image} alt="" className="features-image" />
      <div className="features-card-content">
        <div className="description features-card-title">
            {title}
        </div>
        <div className="description features-card-descr">
            {descr}
        </div>
      </div>
    </div>
  )
}

export default FeaturesCard
