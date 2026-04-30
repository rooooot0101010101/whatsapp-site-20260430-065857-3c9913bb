import React from 'react';
import './globals.css';

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en" className="bg-gray-900 text-white">
      <body className="font-sans">
        <header className="bg-gray-800 p-4">
          <nav className="flex justify-between container mx-auto">
            <h1 className="text-2xl font-bold">Rahul Fitness Coach</h1>
            <ul className="flex space-x-4">
              <li><a href="#home" className="hover:text-secondary">Home</a></li>
              <li><a href="#about" className="hover:text-secondary">About</a></li>
              <li><a href="#training-programs" className="hover:text-secondary">Training Programs</a></li>
              <li><a href="#client-transformations" className="hover:text-secondary">Client Transformations</a></li>
              <li><a href="#pricing-plans" className="hover:text-secondary">Pricing Plans</a></li>
              <li><a href="#contact" className="hover:text-secondary">Contact</a></li>
            </ul>
          </nav>
        </header>
        <main>{children}</main>
        <footer className="bg-gray-800 p-4 text-center">
          <p>&copy; {new Date().getFullYear()} Rahul Fitness Coach. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
};

export default Layout;