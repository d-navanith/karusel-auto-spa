import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

export default function Navbar({ onOpenBooking, onScrollTo }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleShowcaseClick = () => {
    if (location.pathname === '/') {
      onScrollTo('showcase-360');
    } else {
      navigate('/#showcase-360');
    }
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { to: '/', label: 'HOME' },
    { to: '/services', label: 'SERVICES' },
    { to: '/prices', label: 'PRICES' },
    { to: '/gallery', label: 'GALLERY' },
    { to: '/contact', label: 'CONTACT' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/10 ${
        isScrolled
          ? 'bg-[#050608]/92 backdrop-blur-xl py-3 shadow-2xl'
          : 'bg-[#2a2b2e]/55 backdrop-blur-md py-3.5 sm:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
        {/* Left: Official Karusel Auto Spa Logo */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center cursor-pointer group shrink-0"
        >
          <img
            src="/images/logo-karusel-white.png"
            alt="KARUSEL AUTO SPA"
            className="h-8 sm:h-10 lg:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105 filter drop-shadow-[0_0_12px_rgba(255,42,26,0.4)]"
          />
        </Link>

        {/* Center: Clean Uppercase Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-7 xl:space-x-8 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.14em]">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `transition-colors duration-200 py-1 hover:text-[#ff2a1a] ${
                  isActive ? 'text-white' : 'text-zinc-100/90 hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}

          <button
            onClick={handleShowcaseClick}
            className="hover:text-[#ff2a1a] transition-colors py-1 text-zinc-100/90 hover:text-white"
          >
            360° SHOWCASE
          </button>
        </nav>

        {/* Right: Crimson Red Pill APPOINTMENT Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            onClick={onOpenBooking}
            className="px-3.5 py-2 sm:px-6 sm:py-2.5 lg:px-7 rounded-full text-[11px] sm:text-xs lg:text-[13px] font-heading font-bold uppercase tracking-wider bg-[#e5191f] hover:bg-[#ff2a1a] text-white shadow-[0_0_20px_rgba(229,25,31,0.45)] hover:shadow-[0_0_28px_rgba(255,42,26,0.7)] transition-all duration-300 whitespace-nowrap"
          >
            APPOINTMENT
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl glass-panel border border-white/10 lg:hidden text-zinc-300 hover:text-white"
            aria-label="Toggle Mobile Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#ff2a1a]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-black/95 border-b border-white/10 px-6 py-6 backdrop-blur-2xl">
          <div className="flex flex-col space-y-4 text-sm font-bold uppercase tracking-wider text-white">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 hover:text-[#ff2a1a] transition-colors"
              >
                {link.label}
              </NavLink>
            ))}
            <button
              onClick={handleShowcaseClick}
              className="text-left py-2 hover:text-[#ff2a1a] transition-colors"
            >
              360° SHOWCASE
            </button>
            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="w-full mt-2 py-3 rounded-full bg-[#e5191f] text-white font-bold text-center"
            >
              APPOINTMENT
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
