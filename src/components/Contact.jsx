import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaClock, FaWhatsapp } from 'react-icons/fa';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-extrabold uppercase tracking-widest text-sm inline-block">
            Find Us
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-milanText tracking-tight">
            We'd Love to <span className="text-primary">Hear From You</span>
          </h2>
          <p className="text-gray-500 font-light text-base sm:text-lg">
            Have a question, feedback, or want to order? Get in touch with our team.
          </p>
        </div>

        {/* Contact Info & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="bg-secondary/40 rounded-3xl p-8 md:p-10 border border-gray-100 flex-grow space-y-8">
              
              <h3 className="text-2xl font-bold text-gray-800 border-b border-gray-200/60 pb-4">
                Contact Details
              </h3>

              <div className="space-y-6">
                
                {/* Address Card */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-red-50 text-primary rounded-xl mt-0.5">
                    <FaMapMarkerAlt className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">
                      Address
                    </h4>
                    <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                      Sakthi Complex<br />
                      Opp. V.P Oriental High School<br />
                      Chokli, Mahe, Puducherry<br />
                      670672
                    </p>
                  </div>
                </div>

                {/* Phone Card */}
                <a
                  href="tel:+916235064077"
                  className="flex gap-4 items-start group hover:bg-white p-2 -ml-2 rounded-2xl transition-all duration-300"
                >
                  <div className="p-3 bg-red-50 text-primary rounded-xl mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <FaPhoneAlt className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">
                      Phone Number
                    </h4>
                    <p className="text-primary font-semibold text-base mt-1 group-hover:underline">
                      +91 6235064077
                    </p>
                  </div>
                </a>

                {/* Email Card */}
                <a
                  href="mailto:milanrestaurantchokli@gmail.com"
                  className="flex gap-4 items-start group hover:bg-white p-2 -ml-2 rounded-2xl transition-all duration-300"
                >
                  <div className="p-3 bg-red-50 text-primary rounded-xl mt-0.5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <FaEnvelope className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">
                      Email Address
                    </h4>
                    <p className="text-gray-600 text-sm mt-1 truncate group-hover:text-primary transition-colors">
                      milanrestaurantchokli@gmail.com
                    </p>
                  </div>
                </a>

                {/* Working Hours Card */}
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-red-50 text-primary rounded-xl mt-0.5">
                    <FaClock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider">
                      Opening Hours
                    </h4>
                    <p className="text-gray-600 text-sm mt-1 leading-relaxed">
                      Monday - Sunday: <br />
                      <span className="font-medium text-gray-800">11:00 AM - 11:00 PM</span>
                    </p>
                  </div>
                </div>

              </div>

              {/* Chat on WhatsApp CTA Button */}
              <div className="pt-4 border-t border-gray-200/60">
                <a
                  href="https://wa.me/916235064077"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl font-bold uppercase tracking-wider text-white bg-green-600 hover:bg-green-700 active:scale-98 transition-all duration-300 shadow-lg shadow-green-600/20"
                >
                  <FaWhatsapp size={20} />
                  Chat on WhatsApp
                </a>
              </div>

            </div>
          </div>

          {/* Google Map Section (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="w-full h-full min-h-[350px] lg:min-h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white relative group">
              {/* USER MAP EMBED: Paste your Google Maps Embed src in the iframe below */}
              <iframe
                title="MILAN Restaurant Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3905.7954930107297!2d75.556272!3d11.758412!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba426177ffffffb%3A0xe5a3c0c1b7dfb8bd!2sChokli%2C%20Puducherry!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
              {/* Overlay Tip for User */}
              <div className="absolute top-4 left-4 bg-gray-900/90 text-white text-[10px] px-3 py-1.5 rounded-lg shadow-md pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 uppercase tracking-widest font-bold">
                🗺️ Location: Chokli, Mahe
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
