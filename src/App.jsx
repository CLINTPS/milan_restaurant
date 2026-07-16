import Home from './pages/Home';
import { FaWhatsapp } from 'react-icons/fa';

export default function App() {
  return (
    <div className="relative min-h-screen selection:bg-primary selection:text-white">
      {/* Home Page Layout */}
      <Home />

      {/* WhatsApp Floating Action Button (Fixed Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-50 group">
        {/* Pulsing ring animation */}
        <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-75 pointer-events-none"></span>
        
        {/* Tooltip */}
        <span className="absolute right-full mr-3 top-1/2 transform -translate-y-1/2 bg-gray-900/90 text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
          WhatsApp Us
        </span>
        
        {/* Action Button */}
        <a
          href="https://wa.me/916235064077"
          target="_blank"
          rel="noopener noreferrer"
          className="relative flex items-center justify-center w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer border border-green-400/20"
          aria-label="Chat on WhatsApp"
        >
          <FaWhatsapp size={28} />
        </a>
      </div>
    </div>
  );
}
