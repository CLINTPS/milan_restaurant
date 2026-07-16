import { useState } from 'react';

import restaurant2 from '../assets/images/restaurant2.jpg';
import restaurant3 from '../assets/images/restaurant3.jpg';
import food1 from '../assets/images/food1.jpg';
import food2 from '../assets/images/food2.jpg';
import food3 from '../assets/images/food3.jpg';
import food4 from '../assets/images/food4.jpg';

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');

  const galleryItems = [
    {
      id: 1,
      image: food1,
      title: 'Chicken Biriyani',
      category: 'food',
      description: 'Layered basmati rice with aromatic Indian spices and chicken.'
    },
    {
      id: 2,
      image: restaurant2,
      title: 'Our Live Kitchen',
      category: 'dining',
      description: 'Expert chefs preparing delicious meals in absolute hygiene.'
    },
    {
      id: 3,
      image: food2,
      title: 'Spicy Beef Biriyani',
      category: 'food',
      description: 'Slow-cooked traditional beef biryani with roasted garnishes.'
    },
    {
      id: 4,
      image: restaurant3,
      title: 'Elegant Dining Lounge',
      category: 'dining',
      description: 'A cozy ambiance set up for comfortable family dining.'
    },
    {
      id: 5,
      image: food3,
      title: 'Grilled Chicken Shawarma',
      category: 'food',
      description: 'Premium roasted shawarma loaded with house garlic spread.'
    },
    {
      id: 6,
      image: food4,
      title: 'Charcoal Al Faham Platter',
      category: 'food',
      description: 'Traditional middle-eastern charcoal-grilled Al Faham chicken.'
    }
  ];

  const filters = [
    { value: 'all', label: 'All Images' },
    { value: 'food', label: 'Signature Food' },
    { value: 'dining', label: 'Restaurant & Kitchen' }
  ];

  const filteredItems = activeFilter === 'all'
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-primary font-extrabold uppercase tracking-widest text-sm inline-block">
            Our Gallery
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-milanText tracking-tight">
            Glimpse of <span className="text-primary">MILAN</span> Atmosphere
          </h2>
          <p className="text-gray-500 font-light text-base sm:text-lg">
            Explore photos of our delicious preparations and our premium dining facilities.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center flex-wrap gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeFilter === filter.value
                  ? 'bg-primary text-white shadow-lg shadow-primary/20 scale-105'
                  : 'bg-secondary text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 transition-all duration-500">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-3xl bg-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 aspect-[4/3] cursor-pointer"
            >
              {/* Image */}
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Hover Dark Overlay & Text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 z-10 text-white">
                <span className="text-[10px] text-accent font-extrabold uppercase tracking-widest mb-1.5">
                  {item.category === 'food' ? 'Food Creation' : 'Interior Space'}
                </span>
                <h3 className="text-lg font-bold tracking-wide">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-300 mt-1 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
