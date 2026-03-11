import { Helmet } from 'react-helmet-async';
import { Mail, Phone, MapPin, Send, Diamond } from 'lucide-react';

const Contact = () => {
  return (
    <div className="py-24 px-6 lg:px-20 bg-background-dark min-h-screen font-display text-white">
      <Helmet>
        <title>Connect | Platinum Detailing Albuquerque</title>
      </Helmet>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
        <div className="space-y-12">
          <div className="space-y-6">
            <span className="text-primary font-black uppercase tracking-[0.4em] text-xs">Direct Access</span>
            <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none">Let's <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-white">Connect</span></h1>
            <p className="text-slate-400 text-lg max-w-sm">Ready to elevate your driving experience? Inquire about our ceramic packages or full restoration services below.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <div className="p-8 rounded-3xl bg-navy-deep border border-white/5 hover:border-primary/20 transition-all">
                <Phone className="text-primary mb-4" size={24} />
                <h3 className="font-bold mb-1 uppercase tracking-tighter">Phone</h3>
                <p className="text-sm text-slate-500 mb-4">Direct Concierge</p>
                <a href="tel:5551234567" className="text-xl font-black text-white">(555) 123-4567</a>
             </div>
             <div className="p-8 rounded-3xl bg-navy-deep border border-white/5 hover:border-primary/20 transition-all">
                <Mail className="text-primary mb-4" size={24} />
                <h3 className="font-bold mb-1 uppercase tracking-tighter">Email</h3>
                <p className="text-sm text-slate-500 mb-4">Private Inquiries</p>
                <a href="mailto:exclusive@platinumabq.com" className="text-lg font-black text-white hover:text-primary transition-all">exclusive@platinumabq.com</a>
             </div>
          </div>

          <div className="flex items-center gap-4 p-6 rounded-3xl bg-primary/5 border border-primary/10 w-fit">
             <MapPin className="text-primary" size={20} />
             <span className="text-xs font-black uppercase tracking-widest text-slate-300">Serving Albuquerque, Rio Rancho & Santa Fe</span>
          </div>
        </div>

        <div className="relative">
           <div className="absolute -inset-10 bg-primary/10 blur-[80px] rounded-full"></div>
           <div className="relative p-12 rounded-[3.5rem] bg-navy-deep border border-white/10 backdrop-blur-xl">
             <div className="absolute -top-6 -left-6 h-12 w-12 rounded-2xl bg-primary flex items-center justify-center text-background-dark shadow-[0_0_20px_rgba(0,191,255,0.4)]">
                <Diamond size={24} />
             </div>
             
             <form className="space-y-8">
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input className="bg-transparent border-b border-white/10 py-4 outline-none focus:border-primary transition-all text-sm font-medium" placeholder="Identity / Name" />
                    <input className="bg-transparent border-b border-white/10 py-4 outline-none focus:border-primary transition-all text-sm font-medium" placeholder="Digital Address / Email" />
                  </div>
                  <input className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-primary transition-all text-sm font-medium" placeholder="Vehicle Specs (Year, Make, Model)" />
                  <textarea rows="3" className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-primary transition-all text-sm font-medium resize-none" placeholder="Mission / Details of Service"></textarea>
                </div>
                
                <button className="w-full bg-primary text-background-dark py-6 rounded-full font-black text-xl flex items-center justify-center gap-4 group hover:scale-[1.02] transition-transform">
                  INITIATE CONNECTION
                  <Send className="group-hover:translate-x-2 group-hover:-translate-y-1 transition-transform" size={20} />
                </button>
             </form>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
