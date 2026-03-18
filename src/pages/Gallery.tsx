export default function Gallery() {
  const images = [
    { src: "https://images.unsplash.com/photo-1622473590773-f588134b6ce7?auto=format&fit=crop&q=80", alt: "Roof repair in progress", category: "Repair" },
    { src: "https://images.unsplash.com/photo-1594818379496-da1e345b0ded?auto=format&fit=crop&q=80", alt: "Completed roof replacement", category: "Replacement" },
    { src: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80", alt: "Storm damage assessment", category: "Emergency" },
    { src: "https://images.unsplash.com/photo-1605810731664-cae650d58855?auto=format&fit=crop&q=80", alt: "New architectural shingles", category: "Replacement" },
    { src: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80", alt: "Roofing team working", category: "Team" },
    { src: "https://images.unsplash.com/photo-1504307651254-35680f356f27?auto=format&fit=crop&q=80", alt: "Residential roofing project", category: "Replacement" },
  ];

  return (
    <div>
      {/* Header */}
      <div className="bg-[var(--color-brand-blue)] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading font-extrabold text-4xl md:text-5xl mb-6">Our Project Gallery</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            See the quality of our work. From minor repairs to complete tear-offs and replacements.
          </p>
        </div>
      </div>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {images.map((img, idx) => (
              <div key={idx} className="group relative rounded-xl overflow-hidden shadow-md bg-gray-100 aspect-[4/3]">
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="text-[var(--color-brand-orange)] font-bold text-sm mb-1 uppercase tracking-wider">{img.category}</span>
                  <h3 className="text-white font-heading font-bold text-lg">{img.alt}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
