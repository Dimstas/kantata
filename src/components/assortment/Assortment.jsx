import React from 'react'
import './assortment.css'
import AssortmentCard from '../assortment-card/AssortmentCard'
import assortImg1 from './../../imgs/assortment-images/ассортимент1.png'
import assortImg2 from './../../imgs/assortment-images/ассортимент2.png'
import assortImg3 from './../../imgs/assortment-images/ассортимент3.png'

const Assortment = () => {
    const descr1 = '50 г / Зеленый чай с ванильным бисквитом'
    const descr2 = '100 г / Зеленый чай с ванильным бисквитом'
    const descr3 = '200 г / Зеленый чай с ванильным бисквитом'

    const price1 = '250 ₽'
    const price2 = '450 ₽'
    const price3 = '800 ₽'

  return (
    <section className='assortment'>
      <div className="container assortment-container">
                 <div className="title section-title">
                  Ассортимент
                </div>
                <div className="assortment-cards">
                    <AssortmentCard image={assortImg1} price={price1} descr={descr1} key={1}/>
                    <AssortmentCard image={assortImg2} price={price2} descr={descr2} key={2}/>
                    <AssortmentCard image={assortImg3} price={price3} descr={descr3} key={3}/>
                </div>
      </div>
    </section>
  )
}

export default Assortment
