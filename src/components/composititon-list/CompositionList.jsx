import React from 'react'
import './compositionList.css'
const CompositionList = () => {
  return (
    <ul className='description composition-list'>
        <div >В его составе:</div>
                            <li><a className='description' href="#!">зелёный чай </a></li>
                            <li><a className='description' href="#!">лемонграсс </a></li>
                            <li><a className='description' href="#!">кокосовая стружка</a></li>
                            <li><a className='description' href="#!">шиповник</a></li>
                            <li><a className='description' href="#!">кориандр</a></li>
                            <li><a className='description' href="#!">фенхель</a></li>
                            <li><a className='description' href="#!">жареный цикорий</a></li>
                            <li><a className='description' href="#!">корочки бобовых</a></li>
     </ul>
  )
}

export default CompositionList
