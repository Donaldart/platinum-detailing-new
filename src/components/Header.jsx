import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import logo from '../assets/logo.png';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-primary/10 bg-background-dark/80 backdrop-blur-md px-6 py-4 lg:px-20">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Platinum Detailing Logo" className="w-12 h-12 object-cover rounded-full border border-primary/20 shadow-[0_0_15px_rgba(0,191,255,0.2)]" />
          <h2 className="text-xl font-bold tracking-tight text-white uppercase italic font-display">
            Platinum <span className="text-primary">Detailing</span>
          </h2>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10">
          <Link to="/services" className="text-sm font-medium text-slate-300 hover:text-primary transition-colors">Services</Link>
          <Link to="/gallery" className="text-sm font-medium text-slate-300 hover:text-primary transition-colors">Gallery</Link>
          <Link to="/reviews" className="text-sm font-medium text-slate-300 hover:text-primary transition-colors">Reviews</Link>
          <Link to="/contact" className="text-sm font-medium text-slate-300 hover:text-primary transition-colors">Contact</Link>
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/book" className="hidden sm:flex bg-primary text-background-dark px-6 py-2.5 rounded-full font-bold text-sm tracking-wide neon-glow hover:scale-105 transition-transform">
            BOOK NOW
          </Link>
          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-navy-deep border-b border-primary/10 p-6 flex flex-col gap-6 animate-in slide-in-from-top duration-300">
          <Link to="/services" className="text-lg font-bold text-white hover:text-primary" onClick={() => setIsMenuOpen(false)}>Services</Link>
          <Link to="/gallery" className="text-lg font-bold text-white hover:text-primary" onClick={() => setIsMenuOpen(false)}>Gallery</Link>
          <Link to="/reviews" className="text-lg font-bold text-white hover:text-primary" onClick={() => setIsMenuOpen(false)}>Reviews</Link>
          <Link to="/contact" className="text-lg font-bold text-white hover:text-primary" onClick={() => setIsMenuOpen(false)}>Contact</Link>
          <Link to="/book" className="bg-primary text-background-dark text-center py-4 rounded-full font-bold" onClick={() => setIsMenuOpen(false)}>BOOK NOW</Link>
        </div>
      )}
    </header>
  );
};

export default Header;
