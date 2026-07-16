import { useState } from 'react';

import food1 from '../assets/images/food1.jpg';
import food2 from '../assets/images/food2.jpg';
import food3 from '../assets/images/food3.jpg';
import food4 from '../assets/images/food4.jpg';

export default function Menu() {
  const [activeTab, setActiveTab] = useState('all');

  const menuItems = [
    {
      id: 1,
      name: 'Chicken Biriyani',
      description: 'Aromatic basmati rice layered with tender marinated chicken, slow-cooked in traditional dum style with authentic Malabar spices.',
      image: food1,
      category: 'biriyani'
    },
    {
      id: 2,
      name: 'Beef Biriyani',
      description: 'Spicy and rich beef pieces dum-cooked with premium short-grain rice, topped with caramelized onions and roasted cashews.',
      image: food2,
      category: 'biriyani'
    },
    {
      id: 3,
      name: 'Fried Rice',
      description: 'Stir-fried long grain rice cooked with fresh seasonal vegetables, scrambled eggs, shredded chicken, and wok-tossed sauces.',
      image: food1,
      category: 'rice'
    },
    {
      id: 4,
      name: 'Shawarma',
      description: 'Slices of slow-roasted garlic-marinated chicken wrapped in a soft pita roll with crisp pickles, fries, and creamy toum sauce.',
      image: food3,
      category: 'wraps'
    },
    {
      id: 5,
      name: 'Al Faham',
      description: 'Arabian charcoal-grilled chicken marinated in yogurt and a special mix of hot spices, cooked to juicy perfection.',
      image: food4,
      category: 'wraps'
    },
    {
      id: 6,
      name: 'Porotta',
      description: 'Multi-layered, flaky flatbread made from premium flour, stretched and cooked on a hot griddle with a touch of ghee.',
      image: food3,
      category: 'sides'
    },
    {
      id: 7,
      name: 'Chicken Curry',
      description: 'A rich, coconut-infused chicken gravy simmered with shallots, curry leaves, and traditional roasted spices.',
      image: food2,
      category: 'sides'
    },
    {
      id: 8,
      name: 'Fresh Juice',
      description: 'Refreshing, ice-cold beverages squeezed fresh from seasonal fruits like mango, orange, and watermelon.',
      image: food4,
      category: 'sides'
    }
  ];

  const tabs = [
    { id: 'all', name: 'Full Menu' },
    { id: 'biriyani', name: 'Biriyani & Rice' },
    { id: 'wraps', name: 'Arabian Grill & Shawarma' },
    { id: 'sides', name: 'Sides & Drinks' }
  ];

  const filteredItems = activeTab === 'all'
    ? menuItems
    : menuItems.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-20 md:py-28 bg-secondary/50 pattern-dots relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="text-primary font-extrabold uppercase tracking-widest text-sm inline-block">
            Our Specialties
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-milanText tracking-tight">
            Explore the <span className="text-primary">MILAN Menu</span>
          </h2>
          <p className="text-gray-500 font-light text-base sm:text-lg">
            Savor the authentic flavors crafted with expert culinary precision. No compromises on taste.
          </p>
        </div>

        {/* Categories Tabs */}
        <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-16 border-b border-gray-200 pb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 font-semibold text-xs md:text-sm tracking-wider uppercase transition-all duration-300 relative ${
                activeTab === tab.id
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-gray-500 hover:text-primary'
              }`}
            >
              {tab.name}
            </button>
          ))}
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col group"
            >
              {/* Image Container with Zoom effect */}
              <div className="relative overflow-hidden aspect-[4/3] bg-gray-100">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Visual Category Label */}
                <span className="absolute top-4 left-4 px-3 py-1 bg-white/95 backdrop-blur-sm text-primary text-[10px] font-bold uppercase tracking-wider rounded-full shadow-sm">
                  {item.category === 'biriyani' ? 'Biriyani' : item.category === 'rice' ? 'Wok' : item.category === 'wraps' ? 'Arabian' : 'Sides'}
                </span>
              </div>

              {/* Text Body */}
              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2 group-hover:text-primary transition-colors duration-300">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed font-light line-clamp-3">
                    {item.description}
                  </p>
                </div>

                {/* Call to Order Info */}
                <div className="pt-6 mt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-xs font-semibold text-accent-dark tracking-wide uppercase">
                    👨‍🍳 Freshly Made
                  </span>
                  <a
                    href="#contact"
                    className="text-xs font-bold text-primary hover:text-primary-dark tracking-wide uppercase transition-colors"
                  >
                    Order Now &rarr;
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
