import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-brand-blue)] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <span className="font-heading font-extrabold text-2xl text-white block mb-6">
              BDS <span className="text-[var(--color-brand-orange)]">ROOFING</span>
            </span>
            <p className="text-gray-300 mb-6">
              Fast, Reliable, 24/7 Roofing Experts in Katy, TX. From minor repairs to full roof replacements, we've got you covered.
            </p>
            <div className="flex space-x-4">
              {/* Social placeholders */}
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-brand-orange)] transition-colors cursor-pointer">
                <span className="font-bold">f</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-[var(--color-brand-orange)] transition-colors cursor-pointer">
                <span className="font-bold">in</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-6 border-b-2 border-[var(--color-brand-orange)] inline-block pb-1">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/" className="text-gray-300 hover:text-[var(--color-brand-orange)] transition-colors">Home</Link></li>
              <li><Link to="/services" className="text-gray-300 hover:text-[var(--color-brand-orange)] transition-colors">Our Services</Link></li>
              <li><Link to="/about" className="text-gray-300 hover:text-[var(--color-brand-orange)] transition-colors">About Us</Link></li>
              <li><Link to="/gallery" className="text-gray-300 hover:text-[var(--color-brand-orange)] transition-colors">Project Gallery</Link></li>
              <li><Link to="/contact" className="text-gray-300 hover:text-[var(--color-brand-orange)] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-6 border-b-2 border-[var(--color-brand-orange)] inline-block pb-1">Our Services</h3>
            <ul className="space-y-3">
              <li><Link to="/services#repair" className="text-gray-300 hover:text-[var(--color-brand-orange)] transition-colors">Roof Repair</Link></li>
              <li><Link to="/services#replacement" className="text-gray-300 hover:text-[var(--color-brand-orange)] transition-colors">Roof Replacement</Link></li>
              <li><Link to="/services#emergency" className="text-gray-300 hover:text-[var(--color-brand-orange)] transition-colors">Emergency Roofing</Link></li>
              <li><Link to="/services#leak" className="text-gray-300 hover:text-[var(--color-brand-orange)] transition-colors">Leak Detection & Fix</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-xl mb-6 border-b-2 border-[var(--color-brand-orange)] inline-block pb-1">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="text-[var(--color-brand-orange)] mr-3 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-300">Katy, TX & Surrounding Areas</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-[var(--color-brand-orange)] mr-3 flex-shrink-0" size={20} />
                <a href="tel:+17138069576" className="text-gray-300 hover:text-[var(--color-brand-orange)] transition-colors font-bold text-lg">
                  +1 713-806-9576
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="text-[var(--color-brand-orange)] mr-3 flex-shrink-0" size={20} />
                <a href="mailto:info@bdsroofing.com" className="text-gray-300 hover:text-[var(--color-brand-orange)] transition-colors">
                  info@bdsroofing.com
                </a>
              </li>
              <li className="flex items-start">
                <Clock className="text-[var(--color-brand-orange)] mr-3 mt-1 flex-shrink-0" size={20} />
                <span className="text-gray-300">Available 24/7 for Emergencies</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} BDS Roofing Ltd. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-gray-400">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
