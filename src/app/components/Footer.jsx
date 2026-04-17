import { Phone, Mail, MapPin, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-green-800 to-green-900 text-white">
      
      {/* MAIN FOOTER */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-10">
        <div className="grid md:grid-cols-4 gap-8">
          
          {/* BRAND */}
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              Medinova
              <Heart className="w-5 h-5 text-green-300" />
            </h2>
            <p className="mt-3 text-sm text-green-100 leading-relaxed">
              Trusted home nursing & healthcare services with compassion.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-semibold mb-3 text-green-200">Quick Links</h3>
            <ul className="space-y-2 text-sm text-green-100">
              {["Home", "Services", "About", "Contact"].map((item) => (
                <li key={item} className="hover:text-white hover:translate-x-1 transition-all duration-200 cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="font-semibold mb-3 text-green-200">Services</h3>
            <ul className="space-y-2 text-sm text-green-100">
              {["Home Nursing", "Elder Care", "Patient Care", "24x7 Support"].map((item) => (
                <li key={item} className="hover:text-white hover:translate-x-1 transition-all duration-200 cursor-pointer">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-semibold mb-3 text-green-200">Contact</h3>
            <div className="space-y-3 text-sm">
              <a href="tel:+917996054999" className="flex items-center gap-2 text-green-100 hover:text-white transition-colors duration-200">
                <Phone size={16} /> +91 7996054999
              </a>
              <a href="mailto:info@medinova.com" className="flex items-center gap-2 text-green-100 hover:text-white transition-colors duration-200">
                <Mail size={16} /> info@medinova.com
              </a>
              <div className="flex items-center gap-2 text-green-100">
                <MapPin size={16} /> Mumbai, India
              </div>
            </div>
          </div>
          
        </div>
      </div>

      {/* BOTTOM BAR - SHORTER */}
      <div className="border-t border-green-700/50 py-4 text-center">
        <p className="text-xs text-green-200">
          © {new Date().getFullYear()} Medinova. Caring for you.
        </p>
      </div>

    </footer>
  );
}