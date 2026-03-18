import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import QuoteForm from '../components/QuoteForm';

export default function Contact() {
  return (
    <div>
      {/* Header */}
      <div className="bg-[var(--color-brand-blue)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl mb-6">Contact Us</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We're here to help with all your roofing needs. Available 24/7 for emergencies.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-[var(--color-brand-blue)] mb-6">Get In Touch</h2>
              <div className="w-24 h-1 bg-[var(--color-brand-orange)] mb-8"></div>
              
              <p className="text-lg text-gray-600 mb-10">
                Whether you need a free estimate, have a question about our services, or require emergency roof repair, our team is ready to assist you.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Phone size={24} className="text-[var(--color-brand-orange)]" />
                  </div>
                  <div className="ml-6">
                    <h3 className="font-heading font-bold text-xl text-[var(--color-brand-blue)]">Phone</h3>
                    <p className="text-gray-600 mt-1">Call us 24/7 for immediate assistance.</p>
                    <a href="tel:+17138069576" className="text-[var(--color-brand-orange)] font-bold text-xl mt-2 inline-block hover:underline">
                      +1 713-806-9576
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <MapPin size={24} className="text-[var(--color-brand-orange)]" />
                  </div>
                  <div className="ml-6">
                    <h3 className="font-heading font-bold text-xl text-[var(--color-brand-blue)]">Service Area</h3>
                    <p className="text-gray-600 mt-1">Proudly serving Katy, TX and surrounding communities.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Clock size={24} className="text-[var(--color-brand-orange)]" />
                  </div>
                  <div className="ml-6">
                    <h3 className="font-heading font-bold text-xl text-[var(--color-brand-blue)]">Hours</h3>
                    <p className="text-gray-600 mt-1">Regular Hours: Mon-Sat, 8am - 6pm</p>
                    <p className="text-[var(--color-brand-orange)] font-bold mt-1">Emergency Service: 24/7/365</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <Mail size={24} className="text-[var(--color-brand-orange)]" />
                  </div>
                  <div className="ml-6">
                    <h3 className="font-heading font-bold text-xl text-[var(--color-brand-blue)]">Email</h3>
                    <p className="text-gray-600 mt-1">Drop us a line anytime.</p>
                    <a href="mailto:info@bdsroofing.com" className="text-[var(--color-brand-blue)] font-medium mt-2 inline-block hover:text-[var(--color-brand-orange)] transition-colors">
                      info@bdsroofing.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Form */}
            <div className="bg-gray-50 p-2 rounded-2xl">
              <QuoteForm className="h-full shadow-none border-none" />
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-[400px] w-full bg-gray-200 relative">
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <MapPin size={48} className="text-gray-400 mb-4" />
          <p className="text-gray-500 font-medium text-lg">Interactive Map of Katy, TX</p>
          <p className="text-gray-400 text-sm">(Google Maps Embed Placeholder)</p>
        </div>
      </section>
    </div>
  );
}
