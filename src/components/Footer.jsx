import logo from '../assets/logo.png';
import { Github, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-navy-deep py-16 px-6 lg:px-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <img src={logo} alt="Platinum Detailing Logo" className="w-8 h-8 object-cover rounded-full border border-primary/10" />
            <h2 className="text-lg font-bold tracking-tight text-white uppercase italic font-display">Platinum Detailing</h2>
          </div>
          <p className="text-sm text-slate-500 max-w-xs">
            The intersection of high-end chemical engineering and automotive passion. Mobile service brought directly to your sanctuary in Albuquerque, NM.
          </p>
          <div className="flex gap-4 mt-2">
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Twitter size={20} /></a>
            <a href="#" className="text-slate-400 hover:text-primary transition-colors"><Mail size={20} /></a>
          </div>
        </div>
        
        <div>
          <h5 className="text-white font-bold mb-6 font-display uppercase tracking-widest text-sm">Services</h5>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link to="/services" className="hover:text-primary">Paint Protection</Link></li>
            <li><Link to="/services" className="hover:text-primary">Ceramic Coating</Link></li>
            <li><Link to="/services" className="hover:text-primary">Interior Reconditioning</Link></li>
            <li><Link to="/services" className="hover:text-primary">Engine Detailing</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="text-white font-bold mb-6 font-display uppercase tracking-widest text-sm">Company</h5>
          <ul className="space-y-4 text-sm text-slate-500">
            <li><Link to="/contact" className="hover:text-primary">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Our Process</Link></li>
            <li><Link to="/reviews" className="hover:text-primary">Testimonials</Link></li>
            <li><Link to="/book" className="hover:text-primary">Gift Cards</Link></li>
          </ul>
        </div>

        <div>
          <h5 className="text-white font-bold mb-6 font-display uppercase tracking-widest text-sm">Contact</h5>
          <ul className="space-y-4 text-sm text-slate-500">
            <li className="flex items-center gap-3"><MapPin size={16} className="text-primary" /> Albuquerque, NM</li>
            <li className="flex items-center gap-3"><Phone size={16} className="text-primary" /> (505) 987-6543</li>
            <li className="flex items-center gap-3"><Mail size={16} className="text-primary" /> elite@platinumdetail.com</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-slate-600">© {new Date().getFullYear()} Platinum Mobile Detailing. All rights reserved.</p>
        <div className="flex gap-8 text-xs text-slate-600">
          <Link to="#" className="hover:text-primary">Privacy Policy</Link>
          <Link to="#" className="hover:text-primary">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
