import { Instagram, Facebook, MessageCircle } from "lucide-react";

export default function Footer() {

    return (
        <footer className="bg-[#E7CCCC]/20 border-t py-12 px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center md:text-left">
              <h1 className="text-2xl font-bold mb-4 text-[#DE3163]">LucyCookies</h1>
              <p className="text-gray-600 italic">"Baking the world a better place, one cookie at a time."</p>
            </div>
            
            <div className="text-center md:text-left">
              <h5 className="font-bold mb-4 text-gray-800 uppercase tracking-widest text-sm">Sosial Media</h5>
              <ul className="text-gray-600 space-y-2">
                <li className="hover:text-[#DE3163] cursor-pointer transition flex items-center justify-center md:justify-start gap-2">
                  <Instagram className="w-4 h-4" />
                  Instagram
                </li>
                <li className="hover:text-[#DE3163] cursor-pointer transition flex items-center justify-center md:justify-start gap-2">
                  <Facebook className="w-4 h-4" />
                  Facebook
                </li>
                <li className="hover:text-[#DE3163] cursor-pointer transition flex items-center justify-center md:justify-start gap-2">
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </li>
              </ul>
            </div>
            
            <div className="text-center md:text-left">
              <h5 className="font-bold mb-4 text-gray-800 uppercase tracking-widest text-sm">Alamat Lengkap</h5>
              <ul className="text-gray-600 space-y-2 mb-4">
                <li className="hover:text-[#DE3163] cursor-pointer">
                  Jl. Kue Lucu No. 123, Kota Manis
                </li>
              </ul>
              <div className="w-full overflow-hidden rounded-xl shadow-md border-2 border-white">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3951.2136!2d112.6231!3d-7.9839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwNTknMDIuMCJTIDExMsKwMzcnMjMuMiJF!5e0!3m2!1sen!2sid!4v123456789" 
                  width="100%" 
                  height="150" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  className="grayscale hover:grayscale-0 transition duration-500"
                ></iframe>
              </div>
            </div>
          </div>
          
          <div className="mt-12 text-center text-gray-400 text-sm border-t border-gray-200 pt-8">
            © 2026 LucyCookies - Dibuat dengan penuh rasa manis.
          </div>
        </footer>
    );
}

