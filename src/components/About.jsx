import { FaUtensils, FaUsers, FaLeaf, FaClock } from 'react-icons/fa';
import aboutImg from '../assets/images/restaurant1.jpg';

export default function About() {
  const highlights = [
    {
      icon: <FaUtensils className="text-primary w-5 h-5" />,
      title: 'Quality Food',
      desc: 'Expertly prepared dishes using authentic culinary recipes.',
    },
    {
      icon: <FaUsers className="text-primary w-5 h-5" />,
      title: 'Family Friendly',
      desc: 'A welcoming, spacious environment perfect for family gatherings.',
    },
    {
      icon: <FaLeaf className="text-primary w-5 h-5" />,
      title: 'Fresh Ingredients',
      desc: 'Hand-picked, fresh local produce and premium spices daily.',
    },
    {
      icon: <FaClock className="text-primary w-5 h-5" />,
      title: 'Fast Service',
      desc: 'Quick, friendly service to make your dining experience seamless.',
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/40 rounded-full blur-3xl pointer-events-none -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none translate-x-1/3 translate-y-1/3"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Text Section (7 cols on large screens) */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-primary font-extrabold uppercase tracking-widest text-sm inline-block">
              Our Story
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-milanText tracking-tight">
              Crafting Memorable Flavors At <span className="text-primary">MILAN</span>
            </h2>
            <p className="text-gray-600 leading-relaxed font-light text-base sm:text-lg">
              Located in the heart of Chokli, MILAN Restaurant is dedicated to serving mouth-watering dishes that bring families together. Our culinary team combines traditional recipes with contemporary innovations, ensuring every dish is a masterpiece.
            </p>
            <p className="text-gray-600 leading-relaxed font-light text-base hidden sm:block">
              Whether you are dining in with loved ones or ordering your favorite meal, we guarantee a premium experience centered around absolute hygiene, freshness, and unbeatable taste.
            </p>

            {/* Highlights Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
              {highlights.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 p-3 bg-red-50 rounded-xl group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 text-lg group-hover:text-primary transition-colors duration-300">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Image Section (5 cols on large screens) */}
          <div className="lg:col-span-5 relative">
            {/* Design accents */}
            <div className="absolute -top-4 -left-4 w-12 h-12 border-t-4 border-l-4 border-primary rounded-tl-xl pointer-events-none"></div>
            <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-4 border-r-4 border-accent rounded-br-xl pointer-events-none"></div>
            <div className="absolute -z-10 inset-4 bg-accent/25 rounded-2xl rotate-3 scale-102"></div>
            
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-[1.02] transition-transform duration-500">
              <img
                src={aboutImg}
                alt="MILAN Restaurant Interior dining space"
                className="w-full h-auto object-cover aspect-[4/5] sm:aspect-square md:aspect-[4/5]"
                loading="lazy"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
