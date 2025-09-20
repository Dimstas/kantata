import React from 'react'
import './manufacturing.css'
import ManufacturingCard from '../manufacturing-card/ManufacturingCard'
import image1 from './../../imgs/manufacturing-images/manufacturingImage1.png'
import image2 from './../../imgs/manufacturing-images/manufacturingImage2.png'
import image3 from './../../imgs/manufacturing-images/manufacturingImage3.png'
import image4 from './../../imgs/manufacturing-images/manufacturingImage4.png'
import image5 from './../../imgs/manufacturing-images/manufacturingImage5.png'


const Manufacturing = () => {
    const title1 = 'Отбор сырья'
    const title2 = 'Контроль качества'
    const title3 = 'Обработка и смешивание'
    const title4 = 'Упаковка'
    const title5 = 'Контроль на выходе'

    const descr1 = 'Тщательный выбор натуральных ингредиентов — зеленого чая, специй и ароматизаторов — только высокого качества'
    const descr2 = 'Каждая партия проходит строгий контроль на соответствие стандартам безопасности и свежести'
    const descr3 = 'Ингредиенты обрабатываются и смешиваются по уникальной рецептуре для достижения идеального вкуса'
    const descr4 = 'Готовый продукт упаковывается в экологичные материалы, сохраняющие аромат и свежесть'
    const descr5 = 'Перед отправкой каждая партия проверяется на соответствие высоким стандартам качества'


  return (
   <section className='manufacturing'>
         <div className="container manufacturing-container">
                    <div className="title section-title manufacturing-title">
                     Этапы изготовления
                   </div>
                   <div className="manufacturing-cards">
                     <ManufacturingCard key={1} index={1} image={image1} title={title1} descr={descr1} imageSide='right'/>
                     <ManufacturingCard key={2} index={2} image={image2} title={title2} descr={descr2}/>
                     <ManufacturingCard key={3} index={3} image={image3} title={title3} descr={descr3} imageSide='right'/>
                     <ManufacturingCard key={4} index={4} image={image4} title={title4} descr={descr4}/>
                     <ManufacturingCard key={5} index={5} image={image5} title={title5} descr={descr5} imageSide='right'/>
                     
                   </div>
          </div>
       </section>
  )
}

export default Manufacturing
