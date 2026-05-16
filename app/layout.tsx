import React, { PropsWithChildren } from 'react';
import MainNav from '../components/MainNav';
import '../app/globals.css';

const Layout: React.FC<PropsWithChildren> = ({ children }) => {
  return (
    <html lang="en">
      <body>
        <div className="layout">
          <div className="background-rings">
            <div className="background-ring ring-xl" />
            <div className="background-ring ring-lg" />
            <div className="background-ring ring-md" />
            <div className="background-ring ring-sm" />
          </div>
          <MainNav />
          <main>{children}</main>
        </div>
      </body>
    </html>
  );
};

export default Layout;