'use client';

import Link from 'next/link';
import React, { useState } from 'react';
import Logo from './Logo';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Explorer', href: '/explorer' },
  { label: 'Studio', href: '/studio' },
  { label: 'MCR Info', href: '/mcr-info' },
  { label: 'Sheets', href: '/sheets' },
  { label: 'API', href: '/api-info' },
  { label: 'Data Room', href: '/data-room' },
];

const MainNav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="main-nav">
      <div className="nav-left">
        <Logo />
      </div>
      
      {/* Desktop Navigation */}
      <div className="nav-right nav-desktop">
        <ul>
          {navItems.map((item) => (
            <li key={item.label}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
        <Link href="/explorer" className="nav-cta">
          Go to Explorer
        </Link>
      </div>

      {/* Mobile Hamburger Button */}
      <button className="nav-mobile-toggle" onClick={toggleMenu} aria-label="Toggle menu">
        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Navigation Menu */}
      {isMenuOpen && (
        <div className="nav-mobile-menu">
          <ul>
            {navItems.map((item) => (
              <li key={item.label}>
                <Link href={item.href} onClick={closeMenu}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/explorer" className="nav-cta nav-cta-mobile" onClick={closeMenu}>
            Go to Explorer
          </Link>
        </div>
      )}
    </nav>
  );
};

export default MainNav;
