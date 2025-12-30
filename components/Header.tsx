
import React, { useState, useEffect } from 'react';
import { AppView } from '../types';

interface HeaderProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  userRole: string | null;
}

const Header: React.FC<HeaderProps> = ({ currentView, setView, userRole }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    if (currentView !== AppView.LANDING) {
      setView(AppView.LANDING);
      // Brief delay to allow the landing page to mount before scrolling
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const menuItems = [
    { label: 'Home', action: () => scrollToSection('home') },
    { 
      label: 'Services', 
      isDropdown: true, 
      items: [
        { label: 'Bookkeeping', id: 'services' },
        { label: 'Payroll', id: 'services' },
        { label: 'Tax Filing', id: 'services' },
        { label: 'Reporting', id: 'services' }
      ]
    },
    { label: 'Pricing', action: () => scrollToSection('pricing') },
    { label: 'About', action: () => scrollToSection('about') },
    { label: 'Contact', action: () => scrollToSection('contact') },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
    }`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <div 
          className="flex items-center space-x-2 cursor-pointer" 
          onClick={() => scrollToSection('home')}
        >
          <div className="bg-blue-600 p-2 rounded-lg">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <span className={`text-2xl font-bold ${isScrolled ? 'text-gray-900' : 'text-blue-900'}`}>LedgerPro</span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          {menuItems.map((item, idx) => (
            <div key={idx} className="relative group">
              <button 
                onClick={item.action}
                className={`font-medium transition-colors ${
                  isScrolled ? 'text-gray-600 hover:text-blue-600' : 'text-blue-900 hover:text-blue-700'
                } flex items-center space-x-1 py-2`}
              >
                <span>{item.label}</span>
                {item.isDropdown && (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>
              
              {item.isDropdown && (
                <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-gray-100 rounded-xl shadow-xl py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  {item.items?.map((sub, sIdx) => (
                    <button 
                      key={sIdx} 
                      onClick={() => scrollToSection(sub.id)}
                      className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          {userRole ? (
            <button 
              onClick={() => setView(userRole === 'ADMIN' ? AppView.ADMIN_DASHBOARD : AppView.CLIENT_DASHBOARD)}
              className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
            >
              Dashboard
            </button>
          ) : (
            <>
              <button 
                onClick={() => setView(AppView.LOGIN)}
                className={`font-semibold ${isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-blue-900 hover:text-blue-700'}`}
              >
                Client Login
              </button>
              <button 
                onClick={() => setView(AppView.REGISTER)}
                className="bg-blue-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200"
              >
                Get Started
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-blue-900"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
          </svg>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 py-6 px-6 space-y-4 shadow-xl">
          {menuItems.map((item, idx) => (
            <div key={idx}>
              {item.isDropdown ? (
                <div className="space-y-2">
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest px-2">{item.label}</div>
                  {item.items?.map((sub, sIdx) => (
                    <button 
                      key={sIdx}
                      className="block w-full text-left text-lg font-medium text-gray-800 px-2"
                      onClick={() => scrollToSection(sub.id)}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
              ) : (
                <button 
                  className="block w-full text-left text-lg font-medium text-gray-800"
                  onClick={item.action}
                >
                  {item.label}
                </button>
              )}
            </div>
          ))}
          <div className="pt-4 border-t border-gray-100 flex flex-col space-y-4">
            <button onClick={() => { setView(AppView.LOGIN); setMobileMenuOpen(false); }} className="text-center font-medium py-3 border border-blue-600 text-blue-600 rounded-xl">Login</button>
            <button onClick={() => { setView(AppView.REGISTER); setMobileMenuOpen(false); }} className="text-center font-medium py-3 bg-blue-600 text-white rounded-xl">Register</button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
