import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Menu, 
  X, 
  Tractor
} from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: (productName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenInquiry }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header 
      className={`w-full z-50 transition-all duration-300 ${
        isHome 
          ? 'absolute top-0 left-0 bg-gradient-to-b from-black/80 via-black/40 to-transparent text-white'
          : 'relative bg-white border-b border-theme-default shadow-xs text-theme-body'
      }`}
    >
      {/* Main Navbar - Full Window Width */}
      <div className="w-full px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 bg-theme-primary rounded-xl flex items-center justify-center text-white shadow-md shadow-theme-primary group-hover:opacity-90 transition-transform group-hover:scale-105">
            <Tractor className="w-6 h-6 text-theme-accent" />
          </div>
          <div className="flex flex-col">
            <span className={`font-extrabold text-xl tracking-tight leading-none font-heading ${isHome ? 'text-white drop-shadow-xs' : 'text-theme-heading'}`}>
              PRATISHTHA
            </span>
            <span className={`text-xs font-bold tracking-widest uppercase mt-0.5 ${isHome ? 'text-theme-accent drop-shadow-xs' : 'text-theme-primary'}`}>
              AGRO SALES
            </span>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-semibold uppercase tracking-wider transition-all relative py-1 ${
                isActive(link.path)
                  ? isHome 
                    ? 'text-theme-accent font-bold drop-shadow-xs' 
                    : 'text-theme-primary font-bold'
                  : isHome
                    ? 'text-gray-200 hover:text-white drop-shadow-xs'
                    : 'text-theme-muted hover:text-theme-heading'
              }`}
            >
              {link.name}
              {isActive(link.path) && (
                <span className={`absolute bottom-0 left-0 w-full h-0.5 rounded-full ${isHome ? 'bg-theme-accent shadow-xs' : 'bg-theme-primary'}`} />
              )}
            </Link>
          ))}
        </nav>

        {/* Right CTA Button */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/contact"
            id="nav-enquire-btn"
            className={`${
              isHome 
                ? 'bg-theme-accent hover:bg-theme-accent/90 text-white shadow-black/40' 
                : 'bg-theme-primary bg-theme-primary-hover text-white shadow-theme-primary'
            } px-7 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-md hover:shadow-lg hover:scale-[1.02] inline-flex items-center justify-center cursor-pointer`}
          >
            Enquire Now
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/contact"
            className={`${isHome ? 'bg-theme-accent' : 'bg-theme-primary'} text-white text-xs px-3.5 py-2 rounded-full font-bold uppercase tracking-wider inline-flex items-center justify-center`}
          >
            Enquire
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 focus:outline-hidden ${isHome ? 'text-white hover:text-theme-accent' : 'text-theme-heading hover:text-theme-primary'}`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={`lg:hidden border-b px-6 py-5 transition-all animate-fadeIn ${
          isHome 
            ? 'bg-black/95 backdrop-blur-lg border-white/10 text-white' 
            : 'bg-white border-theme-default text-theme-body'
        }`}>
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 px-3 rounded-lg text-base font-semibold uppercase tracking-wider ${
                  isActive(link.path)
                    ? isHome
                    ? 'bg-white/15 text-theme-accent font-bold'
                      : 'bg-theme-primary-light text-theme-primary font-bold'
                    : isHome
                      ? 'text-gray-200 hover:bg-white/5'
                      : 'text-theme-muted hover:bg-black/5'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className={`pt-3 border-t flex flex-col gap-2 ${isHome ? 'border-white/10' : 'border-theme-default'}`}>
              <Link
                to="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className={`w-full py-3 rounded-full text-xs font-bold uppercase tracking-wider text-center ${
                  isHome ? 'bg-theme-accent text-white' : 'bg-theme-primary text-white'
                }`}
              >
                Request Quotation / Call Back
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
