import { Wrench, ShieldCheck, ThumbsUp, Clock, PhoneCall } from 'lucide-react';

export default function Services() {
  const services = [
    {
      id: "repair",
      title: "Roof Repair",
      icon: <Wrench size={40} className="text-[var(--color-brand-orange)]" />,
      problem: "Missing shingles, minor leaks, or storm damage compromising your home's protection.",
      solution: "We conduct a thorough inspection, identify the source of the issue, and provide targeted, lasting repairs.",
      benefits: ["Prevents major water damage", "Extends roof lifespan", "Cost-effective compared to replacement"],
      image: "https://images.unsplash.com/photo-1632759145351-1d592919f522?auto=format&fit=crop&q=80"
    },
    {
      id: "replacement",
      title: "Full Roof Replacement",
      icon: <ShieldCheck size={40} className="text-[var(--color-brand-orange)]" />,
      problem: "Aging roof, severe hail damage, or constant recurring leaks that repairs can't fix.",
      solution: "Complete tear-off of the old roof, inspection of decking, and installation of a brand new, high-quality roofing system.",
      benefits: ["Increases home value", "Maximum protection for decades", "Better energy efficiency"],
      image: "https://images.unsplash.com/photo-1605810731664-cae650d58855?auto=format&fit=crop&q=80"
    },
    {
      id: "emergency",
      title: "Emergency Roofing",
      icon: <Clock size={40} className="text-[var(--color-brand-orange)]" />,
      problem: "Tree fell on roof, severe storm damage, or massive sudden leak requiring immediate attention.",
      solution: "24/7 rapid response team arrives to tarp the roof, secure the property, and plan permanent repairs.",
      benefits: ["Available 24/7/365", "Stops immediate interior damage", "Helps with insurance claims"],
      image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80"
    },
    {
      id: "leak",
      title: "Leak Detection & Fix",
      icon: <ThumbsUp size={40} className="text-[var(--color-brand-orange)]" />,
      problem: "Water stains on the ceiling, but the source of the roof leak is hard to find.",
      solution: "Expert tracing of water paths to find the exact entry point, followed by professional sealing and repair.",
      benefits: ["Stops mold growth", "Protects drywall and insulation", "Peace of mind during rain"],
      image: "https://images.unsplash.com/photo-1594818379496-da1e345b0ded?auto=format&fit=crop&q=80"
    }
  ];

  return (
    <div>
      {/* Header */}
      <div className="bg-[var(--color-brand-blue)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl mb-6">Our Roofing Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Professional, reliable, and affordable roofing solutions for homeowners in Katy, TX.
          </p>
        </div>
      </div>

      {/* Services List */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {services.map((service, index) => (
            <div key={service.id} id={service.id} className={`flex flex-col lg:flex-row gap-12 items-center ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
              
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 bg-[var(--color-brand-blue)]/10 z-10"></div>
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-[400px] object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2">
                <div className="flex items-center mb-4">
                  <div className="w-16 h-16 bg-orange-50 rounded-xl flex items-center justify-center mr-4">
                    {service.icon}
                  </div>
                  <h2 className="font-heading font-extrabold text-3xl text-[var(--color-brand-blue)]">{service.title}</h2>
                </div>
                
                <div className="mb-6">
                  <h3 className="font-bold text-lg text-red-600 mb-2">The Problem:</h3>
                  <p className="text-gray-600">{service.problem}</p>
                </div>
                
                <div className="mb-6">
                  <h3 className="font-bold text-lg text-green-600 mb-2">Our Solution:</h3>
                  <p className="text-gray-600">{service.solution}</p>
                </div>

                <div className="mb-8">
                  <h3 className="font-bold text-lg text-[var(--color-brand-blue)] mb-3">Key Benefits:</h3>
                  <ul className="space-y-2">
                    {service.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center text-gray-600">
                        <div className="w-2 h-2 bg-[var(--color-brand-orange)] rounded-full mr-3"></div>
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>

                <a 
                  href="tel:+17138069576" 
                  className="inline-flex items-center bg-[var(--color-brand-orange)] hover:bg-[var(--color-brand-orange-hover)] text-white font-bold py-3 px-8 rounded-md transition-colors shadow-md"
                >
                  <PhoneCall className="mr-2" size={20} />
                  Get Free Quote
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="py-20 bg-gray-50 border-t border-gray-200 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl text-[var(--color-brand-blue)] mb-6">Not sure what you need?</h2>
          <p className="text-lg text-gray-600 mb-8">
            We offer free, no-obligation roof inspections. We'll come out, assess your roof, and give you an honest recommendation.
          </p>
          <a 
            href="tel:+17138069576" 
            className="inline-flex items-center bg-[var(--color-brand-blue)] hover:bg-gray-900 text-white font-bold py-4 px-10 rounded-lg text-lg transition-all shadow-xl"
          >
            Schedule Free Inspection
          </a>
        </div>
      </section>
    </div>
  );
}
