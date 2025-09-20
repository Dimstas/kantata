import React from 'react'
import mainImage from './../../imgs/main-images/чай.png'
import './main.css'

const Main = () => {
  return (
    <section className='main'>
    <div className="container main-container">
             <div className="main-content">
                <div className="title main-title">
                    Откройте новый вкус: зеленый чай 
                    и ванильный бисквит
                </div>
                <div className="description main-descr">
                    Почувствуйте гармонию природы и десерта — закажите и наслаждайтесь каждым глоточком!
                </div>
                <buttom className="button main-button">
                    Узнать больше
                </buttom>
            </div>
            <div className='main-image-container' >
                <img src={mainImage} alt="main"/>
            </div>
     </div>
    </section>
  )
}

export default Main
