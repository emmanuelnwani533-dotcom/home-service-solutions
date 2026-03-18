import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-[var(--color-brand-blue)] text-white py-2 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span>📍 Serving Katy, TX & Surrounding Areas</span>
            <span>🕒 Available 24/7 for Emergencies</span>
          </div>
          <div className="flex items-center space-x-2 font-semibold">
            <Phone size={16} className="text-[var(--color-brand-orange)]" />
            <a href="tel:+17138069576" className="hover:text-[var(--color-brand-orange)] transition-colors">
              +1 713-806-9576
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="font-heading font-extrabold text-2xl text-[var(--color-brand-blue)]">
                BDS <span className="text-[var(--color-brand-orange)]">ROOFING</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "font-medium transition-colors hover:text-[var(--color-brand-orange)]",
                  location.pathname === link.path ? "text-[var(--color-brand-orange)]" : "text-[var(--color-brand-blue)]"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-[var(--color-brand-orange)] hover:bg-[var(--color-brand-orange-hover)] text-white px-6 py-3 rounded-md font-bold transition-colors shadow-md"
            >
              Get Free Quote
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[var(--color-brand-blue)] hover:text-[var(--color-brand-orange)] focus:outline-none"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {links.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-2 rounded-md text-base font-medium",
                  location.pathname === link.path
                    ? "text-[var(--color-brand-orange)] bg-orange-50"
                    : "text-[var(--color-brand-blue)] hover:text-[var(--color-brand-orange)] hover:bg-gray-50"
                )}
              >
                {link.name}
              </Link>
            ))}
            <a
              href="tel:+17138069576"
              className="block w-full text-center mt-4 bg-[var(--color-brand-orange)] text-white px-3 py-3 rounded-md font-bold"
            >
              Call Now: +1 713-806-9576
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
