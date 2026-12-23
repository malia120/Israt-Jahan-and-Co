import React from 'react';
import Logo from '../Images/LOGO.png';

// href="#about" moves the page down to the part that has id="about".
function Navigation() {
    return (
        <header className="container navbar">
            <a href="#home" className="logo-link">
                <img src={Logo} className="logo" alt="Israt Jahan & Co, accountant and tax advisor" />
            </a>
            <nav aria-label="Main">
                <ul className="navigation">
                    <li><a href="#about">About us</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#dates">Tax dates</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Navigation;
