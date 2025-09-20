import React from 'react'
import './facts.css'
 


const Facts = () => {
 
  return (
   <section className='facts'>
        <div className="container">
            <div className="title section-title facts-title">
                Знаете ли вы?
            </div>
            <div className="facts-content">
                <div className="facts-row">
                    <div className="facts-left-top-block">
                        <p className="description facts-text-1">
                        Зелёный чай помогает улучшить концентрацию и бодрость. Благодаря содержанию кофеина<br /> и L-теанина, он способствует ясности ума и повышению энергии без резких скачков.
                        </p>
                    </div>
                    <div className="facts-right-top-block">
                        <p className="description facts-text-2">
                        Семена фенхеля помогают улучшить пищеварение, снизить вздутие и спазмы, а также укрепляют иммунитет.
                        </p>
                    </div>
                </div>
                <div className="facts-row">
                    <div className="facts-left-bottom-block">
                         <p className="description facts-text-3">
                        Чай с ванилью — это не только вкусно, но и полезно. Ваниль обладает антисептическими свойствами и помогает снизить стресс, создавая ощущение уюта и спокойствия.
                        </p>
                    </div>
                    <div className="facts-right-bottom-block">
                        <p className="description facts-text-4">
                        Ваниль — один из самых дорогих ароматизаторов Настоящая ваниль ценится за свой насыщенный аромат и сложный процесс выращивания, а в нашем чае она добавлена в натуральной форме.
                        </p>
                    </div>
                </div>
            </div>
        </div>
       </section>
  )
}

export default Facts
