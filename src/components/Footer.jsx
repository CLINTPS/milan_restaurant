import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube, FaWhatsapp, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About Us', href: '#about' },
    { label: 'Why Choose Us', href: '#features' },
    { label: 'Our Gallery', href: '#gallery' },
    { label: 'Special Menu', href: '#menu' },
    { label: 'Customer Reviews', href: '#reviews' },
    { label: 'Contact', href: '#contact' },
  ];

  const socialLinks = [
    { icon: <FaFacebookF size={18} />, href: 'https://facebook.com', label: 'Facebook' },
    { icon: <FaInstagram size={18} />, href: 'https://instagram.com', label: 'Instagram' },
    { icon: <FaTwitter size={18} />, href: 'https://twitter.com', label: 'Twitter' },
    { icon: <FaYoutube size={18} />, href: 'https://youtube.com', label: 'YouTube' },
  ];

  return (
    <footer className="bg-gray-950 text-gray-400 pt-16 pb-8 border-t border-gray-900 relative overflow-hidden">
      {/* Design accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 pb-12 border-b border-gray-900">
          
          {/* Logo and About Description (5 cols) */}
          <div className="md:col-span-5 space-y-6">
            <a href="#home" className="flex items-center gap-1.5 group select-none">
              <span className="text-3xl font-extrabold tracking-wider text-primary group-hover:text-primary-light transition-colors duration-300">
                MILAN
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-accent bg-primary text-white px-1.5 py-0.5 rounded shadow-sm">
                RESTO
              </span>
            </a>
            <p className="text-sm text-gray-500 leading-relaxed font-light">
              MILAN Restaurant serves the finest authentic culinary creations in Chokli. Enjoy local flavors, Arabian delicacies, and fresh refreshments in a warm family atmosphere.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {socialLinks.map((social, idx) => (
                <a
                  key={idx}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-gray-900 hover:bg-primary text-gray-400 hover:text-white flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider border-l-2 border-primary pl-3">
              Quick Links
            </h4>
            <ul className="grid grid-cols-1 gap-2.5 text-sm">
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <a
                    href={link.href}
                    className="hover:text-primary transition-colors duration-200 font-light flex items-center gap-1.5"
                  >
                    <span className="text-[10px] text-accent">&bull;</span> {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details (4 cols) */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="text-white font-bold text-sm uppercase tracking-wider border-l-2 border-primary pl-3">
              Get in Touch
            </h4>
            <div className="space-y-4 text-sm font-light">
              
              {/* Address */}
              <a
                href="https://maps.google.com/?q=MILAN+Restaurant+Chokli+Mahe+Puducherry"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-primary transition-colors group"
              >
                <FaMapMarkerAlt className="text-primary mt-1 flex-shrink-0" />
                <span className="text-gray-500 group-hover:text-gray-300 transition-colors">
                  Sakthi Complex, Opp. V.P Oriental High School, Chokli, Mahe, Puducherry 670672
                </span>
              </a>

              {/* Phone */}
              <a
                href="tel:+916235064077"
                className="flex items-center gap-3 hover:text-primary transition-colors"
              >
                <FaPhoneAlt className="text-primary flex-shrink-0" />
                <span>+91 6235064077</span>
              </a>

              {/* Email */}
              <a
                href="mailto:milanrestaurantchokli@gmail.com"
                className="flex items-center gap-3 hover:text-primary transition-colors"
              >
                <FaEnvelope className="text-primary flex-shrink-0" />
                <span className="break-all">milanrestaurantchokli@gmail.com</span>
              </a>

              {/* WhatsApp Quick Link */}
              <a
                href="https://wa.me/916235064077"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-green-500 transition-colors"
              >
                <FaWhatsapp className="text-green-500 flex-shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>

            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600 font-light text-center">
          <p>
            &copy; {new Date().getFullYear()} MILAN Restaurant. All rights reserved.
          </p>
          <p>
            Designed for excellence. Located in Chokli, Mahe, Puducherry.
          </p>
        </div>

      </div>
    </footer>
  );
}
