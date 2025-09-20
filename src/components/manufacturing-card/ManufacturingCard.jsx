import React from 'react'
import './manufacturingCard.css'

const ManufacturingCard = ({index ,image, title, descr, imageSide='left'}) => {
    
    const leftMargin = {
        marginLeft:'120px'
    }

     const rightMargin = {
        marginRight:'22px'
    }
   
        return (
          <div className='manufacturing-card'>
                 {imageSide === 'left' ?(<>
                <img src={image} alt="" className="manufacturing-card-image" />
                <div className="manufacturing-card-content" index={index} style={leftMargin}>
                   <div className="description manufacturing-card-title">
                      {title}
                  </div>
                  <div className="description manufacturing-card-descr">
                      {descr}
                  </div>
                </div>
                </>) : (<>
                 <div className="manufacturing-card-content" index={index} style={rightMargin}>
                    <div className="description manufacturing-card-title">
                        {title}
                    </div>
                    <div className="description manufacturing-card-descr">
                         {descr}
                    </div>
                </div>
                <img src={image} alt="" className="manufacturing-card-image" />
                </>)}
           </div>
        )  
}

export default ManufacturingCard
