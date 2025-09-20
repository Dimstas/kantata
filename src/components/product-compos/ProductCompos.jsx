import React from 'react'
import './productCompos.css'
import compositionImage1 from './../../imgs/composition-images/состав1.png'
import compositionImage2 from './../../imgs/composition-images/состав2.png'
import CompositionList from '../composititon-list/CompositionList'

const ProductCompos = () => {
  return (
    <section className='product-composition'>
      <div className="container product-composition-container">
            <div className="title section-title">
                Идеальный баланс
            </div>
            <div className="product-composition-content">
                <div className="product-composition-image-1">
                    <img src={compositionImage1} alt="" />
                </div>
                <div  className="product-composition-image-2">
                    <img src={compositionImage2} alt="" />
                </div>
                 
                <div className="product-composition-list">
                    <div className="description product-composition-list-descr">
                        Насладитесь натуральным зелёным чаем с нежным вкусом ванильного бисквита 
                    </div>
                        <CompositionList />
                </div>
            </div>
            <div className="description product-composition-descr">
                Этот чай — гармония природных ингредиентов и изысканных ароматов, созданная для тех, кто ценит качество и здоровье
            </div>
       </div>
    </section>
  )
}

export default ProductCompos
