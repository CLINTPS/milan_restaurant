import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Toggle mobile menu
  const toggleMenu = () => setIsOpen(!isOpen);

  // Monitor scroll height to apply custom styles to the sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', path: '#home' },
    { label: 'About', path: '#about' },
    { label: 'Why Choose Us', path: '#features' },
    { label: 'Gallery', path: '#gallery' },
    { label: 'Menu', path: '#menu' },
    { label: 'Reviews', path: '#reviews' },
    { label: 'Contact', path: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ease-in-out ${
        isScrolled
          ? 'glass-nav py-3 shadow-md border-b border-gray-100'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-1.5 group select-none">
            <span className="text-2xl sm:text-3xl font-extrabold tracking-wider text-primary group-hover:text-primary-dark transition-colors duration-300">
              MILAN
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-accent bg-primary text-white px-1.5 py-0.5 rounded shadow-sm">
              RESTO
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.path}
                className={`px-3 py-2 text-sm font-semibold tracking-wide rounded-md transition-all duration-300 ${
                  isScrolled 
                    ? 'text-milanText hover:text-primary hover:bg-red-50/50' 
                    : 'text-white hover:text-accent hover:bg-white/10'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-4 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-primary hover:bg-primary-dark hover:scale-105 transition-all duration-300 shadow-md shadow-primary/30"
            >
              Book Table
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              type="button"
              className={`p-2 rounded-md focus:outline-none transition-colors duration-300 ${
                isScrolled ? 'text-primary' : 'text-white'
              }`}
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-white shadow-xl transition-all duration-300 ease-in-out border-t border-gray-100 ${
          isOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible pointer-events-none'
        }`}
      >
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 bg-white">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.path}
              onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-base font-medium text-gray-800 hover:text-primary hover:bg-gray-50 rounded-lg transition-all duration-200"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-4 px-4">
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="block w-full text-center py-3 rounded-xl font-bold uppercase tracking-wider text-white bg-primary hover:bg-primary-dark shadow-lg shadow-primary/20 transition-all duration-300"
            >
              Book Table
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
