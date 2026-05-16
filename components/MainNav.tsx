import Link from 'next/link';
import React from 'react';
import Logo from './Logo';

const navItems = [
  { label: 'Explorer', href: '/explorer' },
  { label: 'Studio', href: '/studio' },
  { label: 'MCR Info', href: '/mcr-info' },
  { label: 'Sheets', href: '/sheets' },
  { label: 'API', href: '/api-info' },
  { label: 'Data Room', href: '/data-room' },
];

const MainNav = () => {
  return (
    <nav className="main-nav">
      <div className="nav-left">
        <Logo />
      </div>
      <div className="nav-right">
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
    </nav>
  );
};

export default MainNav;