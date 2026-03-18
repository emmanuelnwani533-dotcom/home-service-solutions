import { Link } from 'react-router-dom';
import { ShieldCheck, Clock, Wrench, ThumbsUp, Star, CheckCircle, ArrowRight, PhoneCall } from 'lucide-react';
import QuoteForm from '../components/QuoteForm';

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-[var(--color-brand-blue)] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&q=80" 
            alt="Roofing background" 
            className="w-full h-full object-cover opacity-20"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-16 md:py-24 lg:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center bg-[var(--color-brand-orange)]/20 text-[var(--color-brand-orange)] px-4 py-2 rounded-full font-bold text-sm mb-6 border border-[var(--color-brand-orange)]/30">
                <Star size={16} className="mr-2 fill-current" /> 5.0 Rated Local Contractor
              </div>
              <h1 className="font-heading font-extrabold text-4xl md:text-5xl lg:text-6xl leading-tight mb-6">
                24/7 Roofing Services in Katy, TX – Fast, Reliable & Affordable
              </h1>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl">
                From minor repairs to full roof replacement — we've got you covered. Trusted by Katy homeowners for over a decade.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <a 
                  href="tel:+17138069576" 
                  className="bg-[var(--color-brand-orange)] hover:bg-[var(--color-brand-orange-hover)] text-white font-bold py-4 px-8 rounded-md text-center text-lg transition-all shadow-lg flex items-center justify-center"
                >
                  <PhoneCall className="mr-2" size={24} />
                  Call Now
                </a>
                <a 
                  href="#quote-form" 
                  className="bg-white hover:bg-gray-100 text-[var(--color-brand-blue)] font-bold py-4 px-8 rounded-md text-center text-lg transition-all shadow-lg flex items-center justify-center"
                >
                  Get Free Estimate
                </a>
              </div>
              
              <div className="mt-8 flex items-center space-x-6 text-sm font-medium text-gray-300">
                <div className="flex items-center"><CheckCircle size={18} className="text-[var(--color-brand-orange)] mr-2" /> Fully Licensed</div>
                <div className="flex items-center"><CheckCircle size={18} className="text-[var(--color-brand-orange)] mr-2" /> Insured</div>
                <div className="flex items-center"><CheckCircle size={18} className="text-[var(--color-brand-orange)] mr-2" /> Free Inspections</div>
              </div>
            </div>
            
            <div className="hidden lg:block" id="quote-form">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-12 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck size={32} className="text-[var(--color-brand-blue)]" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">5.0 Rated Local Contractor</h3>
              <p className="text-gray-600">Top-rated by homeowners across Katy for our unmatched quality and service.</p>
            </div>
            
            <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mb-4">
                <MapPin size={32} className="text-[var(--color-brand-orange)]" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">Serving Katy, TX</h3>
              <p className="text-gray-600">Locally owned and operated. We know Texas weather and how to protect your home.</p>
            </div>
            
            <div className="flex flex-col items-center p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mb-4">
                <Clock size={32} className="text-[var(--color-brand-blue)]" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-2">Available 24/7</h3>
              <p className="text-gray-600">Roof emergencies don't wait for business hours. Neither do we. Call us anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-[var(--color-brand-blue)] mb-4">Our Roofing Services</h2>
            <div className="w-24 h-1 bg-[var(--color-brand-orange)] mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive roofing solutions for Katy homeowners. Quality workmanship guaranteed.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Roof Repair', desc: 'Fast fixes for missing shingles, storm damage, and wear.', icon: <Wrench size={32} />, link: '/services#repair' },
              { title: 'Roof Replacement', desc: 'Complete tear-offs and new installations with premium materials.', icon: <ShieldCheck size={32} />, link: '/services#replacement' },
              { title: 'Leak Detection', desc: 'Pinpoint accuracy to find and stop leaks before they cause damage.', icon: <ThumbsUp size={32} />, link: '/services#leak' },
              { title: 'Emergency Roofing', desc: '24/7 rapid response tarping and emergency repairs.', icon: <Clock size={32} />, link: '/services#emergency' },
            ].map((service, idx) => (
              <Link to={service.link} key={idx} className="group block bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                <div className="p-8">
                  <div className="w-14 h-14 bg-gray-50 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[var(--color-brand-orange)] group-hover:text-white text-[var(--color-brand-blue)] transition-colors">
                    {service.icon}
                  </div>
                  <h3 className="font-heading font-bold text-xl mb-3 text-[var(--color-brand-blue)]">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.desc}</p>
                  <div className="flex items-center text-[var(--color-brand-orange)] font-bold group-hover:translate-x-2 transition-transform">
                    Learn More <ArrowRight size={18} className="ml-2" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[var(--color-brand-blue)] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl mb-6">Why Choose BDS Roofing?</h2>
              <div className="w-24 h-1 bg-[var(--color-brand-orange)] mb-8"></div>
              <p className="text-lg text-gray-300 mb-8">
                We don't just fix roofs; we build trust. When you choose BDS Roofing, you're choosing a local Katy team dedicated to protecting your home.
              </p>
              
              <ul className="space-y-6">
                {[
                  { title: 'Fast Response Time', desc: 'We arrive quickly to assess damage and prevent further issues.' },
                  { title: 'Affordable Pricing', desc: 'Transparent quotes with no hidden fees. Financing available.' },
                  { title: 'Experienced Team', desc: 'Decades of combined experience in Texas roofing systems.' },
                  { title: '24/7 Availability', desc: 'Storm hit at 2 AM? We are ready to answer your call.' },
                ].map((item, idx) => (
                  <li key={idx} className="flex">
                    <div className="flex-shrink-0 mt-1">
                      <div className="w-8 h-8 rounded-full bg-[var(--color-brand-orange)] flex items-center justify-center">
                        <CheckCircle size={16} className="text-white" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-heading font-bold text-xl">{item.title}</h4>
                      <p className="text-gray-400 mt-1">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <div className="absolute inset-0 bg-[var(--color-brand-orange)] rounded-2xl transform translate-x-4 translate-y-4"></div>
              <img 
                src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80" 
                alt="Roofing professionals at work" 
                className="relative rounded-2xl z-10 w-full h-auto object-cover shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Before & After Gallery */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-[var(--color-brand-blue)] mb-4">Our Work Speaks for Itself</h2>
            <div className="w-24 h-1 bg-[var(--color-brand-orange)] mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              See the difference a professional roof repair or replacement makes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Project 1 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-200">
              <div className="grid grid-cols-2">
                <div className="relative h-64">
                  <img src="https://images.unsplash.com/photo-1622473590773-f588134b6ce7?auto=format&fit=crop&q=80" alt="Before roof repair" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded font-bold text-sm">BEFORE</div>
                </div>
                <div className="relative h-64">
                  <img src="https://images.unsplash.com/photo-1594818379496-da1e345b0ded?auto=format&fit=crop&q=80" alt="After roof repair" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded font-bold text-sm">AFTER</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-heading font-bold text-xl mb-2">Storm Damage Repair - Katy, TX</h3>
                <p className="text-gray-600">Complete replacement of wind-damaged shingles and underlayment.</p>
              </div>
            </div>

            {/* Project 2 */}
            <div className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-200">
              <div className="grid grid-cols-2">
                <div className="relative h-64">
                  <img src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80" alt="Before roof replacement" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded font-bold text-sm">BEFORE</div>
                </div>
                <div className="relative h-64">
                  <img src="https://images.unsplash.com/photo-1605810731664-cae650d58855?auto=format&fit=crop&q=80" alt="After roof replacement" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded font-bold text-sm">AFTER</div>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-heading font-bold text-xl mb-2">Full Roof Replacement - Cinco Ranch</h3>
                <p className="text-gray-600">Upgraded to architectural shingles for better durability and curb appeal.</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link to="/gallery" className="inline-flex items-center font-bold text-[var(--color-brand-blue)] hover:text-[var(--color-brand-orange)] transition-colors text-lg">
              View Full Gallery <ArrowRight className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-[var(--color-brand-blue)] mb-4">What Katy Homeowners Say</h2>
            <div className="w-24 h-1 bg-[var(--color-brand-orange)] mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Sarah M.', loc: 'Katy, TX', text: 'BDS Roofing came out the same day I called about a leak. They found the issue quickly and fixed it for a very fair price. Highly recommend!' },
              { name: 'James T.', loc: 'Cinco Ranch', text: 'We needed a full roof replacement after the last hail storm. The crew was professional, cleaned up perfectly, and the new roof looks amazing.' },
              { name: 'Robert W.', loc: 'Katy, TX', text: 'I called them at 3 AM when a branch went through our roof. They were here within an hour to tarp it and returned the next day to fix it permanently. Lifesavers.' }
            ].map((review, idx) => (
              <div key={idx} className="bg-white p-8 rounded-xl shadow-md border border-gray-100 relative">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} className="fill-current" />)}
                </div>
                <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500 text-xl">
                    {review.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <h4 className="font-bold text-[var(--color-brand-blue)]">{review.name}</h4>
                    <p className="text-sm text-gray-500">{review.loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-[var(--color-brand-orange)] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-extrabold text-4xl md:text-5xl mb-6">Need Roofing Help Now?</h2>
          <p className="text-xl mb-10 opacity-90">Don't wait for a small leak to become a major problem. Call the Katy roofing experts today.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a 
              href="tel:+17138069576" 
              className="bg-[var(--color-brand-blue)] hover:bg-gray-900 text-white font-extrabold py-5 px-10 rounded-lg text-xl transition-all shadow-2xl flex items-center justify-center transform hover:scale-105"
            >
              <PhoneCall className="mr-3" size={28} />
              +1 713-806-9576
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

// MapPin component missing from lucide-react import above
function MapPin(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}
