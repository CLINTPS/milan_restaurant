import heroImg from '../assets/images/milan exterior_page-0001.jpg';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-gray-900"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={heroImg}
          alt="MILAN Restaurant Gourmet Experience"
          className="w-full h-full object-cover object-center scale-105 animate-fade-in"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-transparent z-10"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/20 rounded-full blur-3xl z-10 pointer-events-none"></div>
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left w-full">
        <div className="max-w-2xl text-white">
          
          {/* Accent Welcome Subheading */}
          <span className="inline-block text-accent font-extrabold uppercase tracking-widest text-xs sm:text-sm bg-primary/25 border border-primary/45 px-3 py-1.5 rounded-full mb-6 animate-fade-in-up">
            ✨ Welcome to Culinary Perfection
          </span>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6 animate-fade-in-up animation-delay-200">
            MILAN <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light via-accent to-accent-dark">
              Restaurant
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-gray-300 mb-10 leading-relaxed font-light animate-fade-in-up animation-delay-300">
            Experience the true essence of premium dining. We prepare delicious, authentic dishes crafted with fresh local ingredients, served with a passion for excellence.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:items-center animate-fade-in-up animation-delay-400">
            <a
              href="#gallery"
              className="px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider text-white bg-primary hover:bg-primary-dark hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-primary/30 text-center"
            >
              View Gallery
            </a>
            <a
              href="#contact"
              className="px-8 py-4 rounded-full text-sm font-bold uppercase tracking-wider text-gray-800 bg-white hover:bg-secondary hover:text-primary hover:scale-105 active:scale-95 transition-all duration-300 shadow-md text-center"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Smooth Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex flex-col items-center gap-2 select-none animate-pulse">
        <span className="text-[10px] text-gray-400 font-semibold uppercase tracking-widest">
          Scroll Down
        </span>
        <div className="w-1.5 h-6 bg-gray-500 rounded-full relative overflow-hidden">
          <div className="w-full h-2 bg-accent rounded-full absolute top-1 left-0 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
