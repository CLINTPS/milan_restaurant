import { FaStar, FaQuoteLeft } from 'react-icons/fa';

export default function Reviews() {
  const reviews = [
    {
      id: 1,
      name: 'Anish Kumar',
      role: 'Local Guide',
      initials: 'AK',
      color: 'bg-primary text-white',
      rating: 5,
      comment: 'MILAN is hands down the best place for Biriyani in the Chokli-Mahe area. The spices are authentic and the rice is perfectly fluffy. The meat is so tender!'
    },
    {
      id: 2,
      name: 'Fathima R.',
      role: 'Food Enthusiast',
      initials: 'FR',
      color: 'bg-accent text-gray-900',
      rating: 5,
      comment: 'Their Al Faham chicken is cooked to juicy perfection with that nice smoky charcoal flavor. We visited with family and loved the clean, cozy seating.'
    },
    {
      id: 3,
      name: 'Rahul Dev',
      role: 'Regular Customer',
      initials: 'RD',
      color: 'bg-gray-800 text-white',
      rating: 5,
      comment: 'Amazing fast service. The staff is polite, and the hygiene stands out. Don’t miss trying their layered Porotta and fresh juice!'
    }
  ];

  return (
    <section id="reviews" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Accent blobs */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-red-50 rounded-full blur-3xl pointer-events-none translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-yellow-50 rounded-full blur-3xl pointer-events-none -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-extrabold uppercase tracking-widest text-sm inline-block">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-milanText tracking-tight">
            Loved By Our <span className="text-primary">Customers</span>
          </h2>
          <p className="text-gray-500 font-light text-base sm:text-lg">
            Hear from our diners about their dining experiences at MILAN Restaurant.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-100/70 border border-gray-100 hover:-translate-y-1 transition-transform duration-300 relative"
            >
              {/* Quote Icon Accent */}
              <div className="absolute top-6 right-8 text-gray-100">
                <FaQuoteLeft size={36} />
              </div>

              {/* Star Rating */}
              <div className="flex gap-1 mb-5">
                {[...Array(rev.rating)].map((_, i) => (
                  <FaStar key={i} className="text-accent w-4 h-4" />
                ))}
              </div>

              {/* Comment text */}
              <p className="text-gray-600 leading-relaxed font-light text-sm italic mb-6 relative z-10">
                "{rev.comment}"
              </p>

              {/* Profile details */}
              <div className="flex items-center gap-4 border-t border-gray-100 pt-5">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm tracking-wider shadow-inner ${rev.color}`}>
                  {rev.initials}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-sm">
                    {rev.name}
                  </h3>
                  <span className="text-xs text-gray-400">
                    {rev.role}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
