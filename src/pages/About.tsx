import { ShieldCheck, Users, MapPin, Award } from 'lucide-react';

export default function About() {
  return (
    <div>
      {/* Header */}
      <div className="bg-[var(--color-brand-blue)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl mb-6">About BDS Roofing</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Serving homeowners across Katy, TX with trusted, reliable roofing solutions.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-[var(--color-brand-blue)] mb-6">Your Local Katy Roofing Experts</h2>
              <div className="w-24 h-1 bg-[var(--color-brand-orange)] mb-8"></div>
              
              <div className="space-y-6 text-lg text-gray-600">
                <p>
                  At BDS Roofing Ltd, we understand that your roof is the first line of defense for your home and your family. Based right here in Katy, Texas, we've built our reputation on honesty, quality craftsmanship, and unparalleled customer service.
                </p>
                <p>
                  We aren't storm chasers who disappear after the job is done. We are your neighbors. We know the unique challenges that Texas weather—from blistering heat to severe hailstorms—presents to roofing systems.
                </p>
                <p>
                  Whether you need a minor leak patched in the middle of the night or a complete roof replacement, our experienced team is ready to deliver fast, reliable, and affordable solutions.
                </p>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-gray-100 rounded-2xl transform rotate-3 z-0"></div>
              <img 
                src="https://images.unsplash.com/photo-1504307651254-35680f356f27?auto=format&fit=crop&q=80" 
                alt="Roofing team" 
                className="relative z-10 rounded-2xl shadow-xl w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-[var(--color-brand-blue)] mb-4">Why We Stand Out</h2>
            <div className="w-24 h-1 bg-[var(--color-brand-orange)] mx-auto mb-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <MapPin size={32} className="text-[var(--color-brand-orange)]" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3 text-[var(--color-brand-blue)]">Local Roots</h3>
              <p className="text-gray-600">Based in Katy, TX. We serve our community with pride and accountability.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck size={32} className="text-[var(--color-brand-orange)]" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3 text-[var(--color-brand-blue)]">Unmatched Reliability</h3>
              <p className="text-gray-600">Fully licensed, insured, and committed to doing the job right the first time.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users size={32} className="text-[var(--color-brand-orange)]" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3 text-[var(--color-brand-blue)]">Expert Team</h3>
              <p className="text-gray-600">Our roofers are highly trained professionals with years of hands-on experience.</p>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 text-center">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <Award size={32} className="text-[var(--color-brand-orange)]" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3 text-[var(--color-brand-blue)]">Quality Materials</h3>
              <p className="text-gray-600">We only use premium roofing materials that are built to withstand Texas weather.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
