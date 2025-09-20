import React from 'react'
import './footer.css'
import logo from './../../imgs/header-and-footer-icons/logo.svg'
import FooterLinksList from '../lists/footer-links-list/FooterLinksList'
import FooterContactsList from '../lists/footer-contacts-list/FooterContactsList'
const Footer = () => {
  return (
    <footer className='footer'>
      <div className="container footer-container">
        <div className="footer-logo-container">
            <img className='footer-logo' src={logo} alt='Logo'>
            </img>
            <small className='description footer-logo-description'>
                Чай, который согревает сердце
            </small>
        </div>
        <div className="footer-info">
            <FooterLinksList />
            <FooterContactsList />
        </div>
      </div>
    </footer>
  )
}

export default Footer
