import React from 'react'
import './features.css'
import featuresImage1 from './../../imgs/features-images/featuresImage1.png'
import featuresImage2 from './../../imgs/features-images/featuresImage2.png'
import featuresImage3 from './../../imgs/features-images/featuresImage3.png'
import FeaturesCard from '../features-card/FeaturesCard'


const Features = () => {

    const title1 = 'Уникальный вкус и аромат'
    const title2 = 'Натуральный состав'
    const title3 = 'Полезные свойства'

    const descr1 ='Гармоничное сочетание свежести зеленого чая с нежностью ванильного бисквита и пряных нот — создают неповторимый вкус'
    const descr2 ='Только натуральные ингредиенты: зелёный чай, специи и ароматизаторы без искусственных добавок'
    const descr3 ='Богат антиоксидантами, способствует укреплению иммунитета и улучшению настроения'

    return (
    <section className='features'>
      <div className="container features-container">
                 <div className="title section-title features-title">
                  Что делает чай особенным?
                </div>
                <div className="features-cards">
                    <FeaturesCard image={featuresImage1} title={title1} descr={descr1} key={1}/>
                    <FeaturesCard image={featuresImage2} title={title2} descr={descr2} key={2}/>
                    <FeaturesCard image={featuresImage3} title={title3} descr={descr3} key={3}/>

                </div>
      </div>
    </section>
  )
}

export default Features
