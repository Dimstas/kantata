import React from 'react'
import './footerLinksList.css'

const FooterLinksList = () => {
  return (
    <ul className='footer-links-list'>
        <li>
            <a className='description' href="#!">Главная</a>
        </li>
          <li>
            <a className='description' href="#!">О нас</a>
        </li>
          <li>
            <a className='description' href="#!">Каталог</a>
        </li>
          <li>
            <a className='description' href="#!">Доставка</a>
        </li>
    </ul>
  )
}

export default FooterLinksList
