import { FaLeaf, FaConciergeBell, FaTag, FaShieldAlt } from 'react-icons/fa';

export default function Features() {
  const cards = [
    {
      icon: <FaLeaf className="w-8 h-8 text-primary" />,
      title: 'Fresh Food',
      desc: 'We use high-grade fresh ingredients and spices, cooking every meal only after you order to preserve organic taste.',
    },
    {
      icon: <FaConciergeBell className="w-8 h-8 text-accent-dark" />,
      title: 'Quality Service',
      desc: 'Our staff is committed to providing outstanding hospitality, ensuring you feel right at home during your visit.',
    },
    {
      icon: <FaTag className="w-8 h-8 text-primary" />,
      title: 'Affordable Price',
      desc: 'We offer premium gourmet dishes and generous portions at competitive, family-friendly prices.',
    },
    {
      icon: <FaShieldAlt className="w-8 h-8 text-accent-dark" />,
      title: 'Clean Environment',
      desc: 'Strict hygiene controls, sanitization, and clean dining areas form the foundation of our daily operations.',
    },
  ];

  return (
    <section id="features" className="py-20 md:py-28 bg-secondary/50 pattern-dots relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-extrabold uppercase tracking-widest text-sm inline-block">
            Our Standards
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-milanText tracking-tight">
            Why Dine At <span className="text-primary">MILAN Restaurant</span>?
          </h2>
          <p className="text-gray-500 font-light text-base sm:text-lg">
            We are dedicated to establishing high benchmarks in quality, hygiene, and dining pleasure.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-100 hover:shadow-2xl hover:shadow-red-50 hover:-translate-y-2 transition-all duration-300 border border-gray-100/50 group flex flex-col items-center text-center"
            >
              {/* Icon Container */}
              <div className="mb-6 p-4 rounded-2xl bg-secondary group-hover:bg-red-50 transition-colors duration-300">
                {card.icon}
              </div>
              
              {/* Card Header */}
              <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-primary transition-colors duration-300">
                {card.title}
              </h3>
              
              {/* Card Body */}
              <p className="text-sm text-gray-500 leading-relaxed font-light">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
