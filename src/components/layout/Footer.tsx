import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Linkedin, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-white pt-20 pb-8 relative overflow-hidden">
      {/* Subtle gradient accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[2px] bg-gradient-to-r from-transparent via-brand-orange/30 to-transparent"></div>
      
      <div className="container mx-auto px-4 lg:px-8 relative">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">
          {/* Company Info */}
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5 mb-6">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-orange to-orange-500 flex items-center justify-center">
                <span className="text-white font-display font-bold text-lg">S</span>
              </div>
              <h3 className="font-display text-2xl font-bold tracking-tight">
                Shailu<span className="text-brand-orange">.</span>
              </h3>
            </Link>
            <p className="font-body text-gray-300 mb-6 leading-relaxed">
              Your trusted partner for stress-free home shifting and transport services. 
              Safe, reliable, and affordable moving solutions.
            </p>
            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/[0.06] hover:bg-brand-orange flex items-center justify-center transition-all duration-300 border border-white/[0.08] hover:border-brand-orange"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/[0.06] hover:bg-brand-orange flex items-center justify-center transition-all duration-300 border border-white/[0.08] hover:border-brand-orange"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/[0.06] hover:bg-brand-orange flex items-center justify-center transition-all duration-300 border border-white/[0.08] hover:border-brand-orange"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-xl bg-white/[0.06] hover:bg-brand-orange flex items-center justify-center transition-all duration-300 border border-white/[0.08] hover:border-brand-orange"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-lg font-bold mb-6 tracking-tight">Our Services</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/home-shifting" className="font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Home Shifting
                </Link>
              </li>
              <li>
                <Link to="/office-relocation" className="font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Office Relocation
                </Link>
              </li>
              <li>
                <Link to="/packing-services" className="font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Packing Services
                </Link>
              </li>
              <li>
                <Link to="/local-transport" className="font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Local Transport
                </Link>
              </li>
              <li>
                <Link to="/loading-unloading" className="font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Loading & Unloading
                </Link>
              </li>
              <li>
                <Link to="/storage-solutions" className="font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Storage Solutions
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-lg font-bold mb-6 tracking-tight">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Our Services
                </Link>
              </li>
              <li>
                <Link to="/service-areas" className="font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Service Areas
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Testimonials
                </Link>
              </li>
              <li>
                <Link to="/get-quote" className="font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Get Quote
                </Link>
              </li>
              <li>
                <Link to="/contact" className="font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 flex items-center gap-1 group">
                  <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display text-lg font-bold mb-6 tracking-tight">Contact Info</h4>
            <div className="space-y-4">
              <a
                href="tel:+917011638761"
                className="flex items-start gap-3 font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 group"
              >
                <Phone className="w-5 h-5 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <div className="font-mono font-semibold text-lg text-white">+91 7011638761</div>
                  <div className="text-sm">Call & WhatsApp</div>
                </div>
              </a>
              <a
                href="mailto:info@shailumovers.com"
                className="flex items-start gap-3 font-body text-gray-300 hover:text-brand-orange transition-colors duration-300 group"
              >
                <Mail className="w-5 h-5 mt-1 flex-shrink-0 group-hover:scale-110 transition-transform" />
                <div>
                  <div className="text-white">info@shailumovers.com</div>
                  <div className="text-sm">Email us anytime</div>
                </div>
              </a>
              <div className="flex items-start gap-3 font-body text-gray-300">
                <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-white">Sector 101, Noida, UP, IN</div>
                  <div className="text-sm">Services Area: Noida, Greater Noida, Delhi NCR</div>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <button
              onClick={() => window.open('https://wa.me/917011638761?text=Hi,%20I%20need%20help%20with%20moving%20services', '_blank')}
              className="mt-6 w-full bg-[#25D366] hover:bg-[#25D366]/90 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/[0.06] pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-body text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Shailu Movers. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="font-body text-gray-400 hover:text-brand-orange text-sm transition-colors duration-300">
                Privacy Policy
              </a>
              <a href="#" className="font-body text-gray-400 hover:text-brand-orange text-sm transition-colors duration-300">
                Terms of Service
              </a>
              <a href="#" className="font-body text-gray-400 hover:text-brand-orange text-sm transition-colors duration-300">
                Sitemap
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
