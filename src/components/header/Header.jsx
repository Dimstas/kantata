import headerMenuIcon from './../../imgs/header-and-footer-icons/Menu.svg'
import logo from './../../imgs/header-and-footer-icons/logo.svg'
import searchIcon from './../../imgs/header-and-footer-icons/searchIcon.svg'
import profileIcon from './../../imgs/header-and-footer-icons/profileIcon.svg'

import  './header.css';

const Header = () => {
    return (
        <header className= "header">
            <div className="container header_row">
                    <div className="header-menu">
                        <img src={headerMenuIcon} alt="Menu"/>
                   </div>
                    <div className="header-logo">
                        <img src={logo} alt="Logo"/>
                   </div>
                    <div className="header-menu-icons">
                        <img src={searchIcon} alt="Search"/>
                        <img src={profileIcon} alt="Profile"/>
                   </div>
             </div>
        </header>
    );
};

export default Header;