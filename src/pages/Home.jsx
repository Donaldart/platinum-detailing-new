import { Helmet } from 'react-helmet-async';
import { ArrowRight, Star, Verified, CheckCircle, Phone, Mail, Instagram } from 'lucide-react';
import heroGif from '../assets/platinum detailing.gif';
import { Link } from 'react-router-dom';

const Home = () => {
  const brandLogos = ['PORSCHE', 'FERRARI', 'LAMBORGHINI', 'ASTON MARTIN', 'MCLAREN'];
  
  const services = [
    {
      title: 'Ceramic Shield',
      price: 'From $599',
      desc: 'Nano-ceramic coating that provides ultimate hydrophobic properties and a deep glass-like finish.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuApXbTEd2ixRgYnEDl0oBlu5u8zbz25Dd0bn1T59H9T8Vv_PuhTi3V1T08sf3id1r8WaOY9T07S7gPN2_wZTAJIoFSyHbVI7nl9req8PRXrHfWiVoXZUz58FHb_3JpQgpqz1NE6xn9lKa_HbJFOk2EilTgic_Xs5saNxprZiJspXIoKsiIgWfCd7mkc0WIXV73edOgieiKJ88CBYDBEC7jqGwqq0ez3hN09by66Ezi21Iec10ozPe9YvYVHK36OEusCsOIBYAjVnQ'
    },
    {
      title: 'Platinum Interior',
      price: 'From $249',
      desc: 'Steam sanitization, leather conditioning, and surgical-grade cleaning of every crevice.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDj_JBx_nq4qTzNf9wSP3SYCryDDCBxuaMc5JeM1f_60C_IVnopgiBetZohr8cmrdw0FmBlh7RL7laVMQJS1C-Xlm4h7b2c6y-kvIEvjqMbSAG41m3XP92DjxettAh98pAWiIfRAT1HXUocQ7NI3p1pIBNRk5Xfo-rBcURglfzIAcQdX_PNBEoOd8WRoGh9AI3mWENwZtfto6QmMA1hKHvQYu0crLYg9S0Fdw4Qa3bzsrEs_vKZ2pOC6GTb484F8yUiDAbbjrws4w',
      popular: true
    },
    {
      title: 'Paint Correction',
      price: 'From $799',
      desc: 'Multi-stage machine polishing to remove swirl marks, light scratches, and oxidation.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAGrDNS8asiS8gRv51pTHFPHOscUj_0bo6tUNvOYnGYB7oJAjmopwvJ45bdkvqJl-ANAB3b-eK0_sXz73u6N6SCb1GnU62vRzlJZ7Iz6gpkZbVmi0AY0iMUyAHVDKz67VZCuiIzPBYsMFGCls_nxWwG_9c12jbWpXbuLtIZyA0dttqyuGP0ME32QkLgWBkU0xXT-vsZxL-XV192SrYKgLzkLFflxLS4dLg2wMCHrjN5eIoZ8MZ6KxINYcNy5x0jIqOG_uFwYaY9yw'
    }
  ];

  return (
    <div className="bg-background-dark min-h-screen text-slate-100 antialiased overflow-x-hidden">
      <Helmet>
        <title>Platinum Mobile Detailing | Elite Automotive Care</title>
        <meta name="description" content="Elite Mobile Care – Delivered to Your Door. Experience the ultimate in automotive luxury with our premium mobile detailing services." />
      </Helmet>

      <main className="relative">
        {/* Hero Section */}
        <section className="relative min-h-[90vh] flex items-center pt-10 pb-20 px-6 lg:px-20 overflow-hidden">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="flex flex-col gap-8">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-xs font-bold tracking-widest text-primary uppercase">Now Available in Miami & Palm Beach</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight text-white">
                Elite Mobile Care – <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Delivered to Your Door</span>
              </h1>
              <p className="text-lg text-slate-400 max-w-xl">
                Experience the ultimate in automotive luxury with our premium mobile detailing services. Precision, care, and futuristic protection for your masterpiece.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/book" className="bg-primary text-background-dark px-10 py-4 rounded-full font-black text-lg neon-glow flex items-center gap-2 group">
                  BOOK YOUR SESSION
                  <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/services" className="border border-slate-700 bg-white/5 backdrop-blur hover:bg-white/10 text-white px-10 py-4 rounded-full font-bold text-lg text-center flex items-center justify-center">
                  VIEW SERVICES
                </Link>
              </div>
              {/* Trust Signals */}
              <div className="flex items-center gap-8 pt-4">
                <div className="flex flex-col gap-1 border-l-2 border-primary pl-4">
                  <div className="flex items-center gap-1 text-primary">
                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-300">5.0 Google Rating</p>
                </div>
                <div className="flex flex-col gap-1 border-l-2 border-primary pl-4">
                  <span className="text-white font-bold text-xl leading-none">1,200+</span>
                  <p className="text-xs font-bold uppercase tracking-widest text-slate-300">Exotic Cars Detailed</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-20 bg-primary/20 blur-[120px] rounded-full"></div>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src={heroGif} 
                  className="w-full h-auto object-cover" 
                  alt="Elite Detailing Showcase" 
                  loading="eager"
                  fetchpriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent"></div>
              </div>
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 glass-card p-6 rounded-2xl shadow-xl flex items-center gap-4 border border-primary/30">
                <div className="bg-primary/20 p-3 rounded-full text-primary">
                  <Verified size={24} />
                </div>
                <div>
                  <p className="text-white font-bold">Ceramic Certified</p>
                  <p className="text-slate-400 text-xs uppercase tracking-tighter">Lifetime Warranty</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Brand Logos */}
        <section className="py-12 bg-navy-deep/50 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center items-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
            {brandLogos.map((brand) => (
              <span key={brand} className="text-2xl font-bold tracking-tighter text-white">{brand}</span>
            ))}
          </div>
        </section>

        {/* Services Section */}
        <section className="py-24 px-6 lg:px-20 bg-background-dark">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="max-w-2xl">
                <h2 className="text-primary font-bold uppercase tracking-widest text-sm mb-4">World Class Care</h2>
                <h3 className="text-4xl md:text-5xl font-bold text-white leading-tight">Elite Packages for the <br/><span className="italic">Modern Collector</span></h3>
              </div>
              <p className="text-slate-400 max-w-sm mb-2">
                We use the finest nanotechnology and chemical engineering to ensure your vehicle looks better than the day it left the showroom.
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {services.map((service, idx) => (
                <div key={idx} className={`group glass-card p-2 rounded-lg ${service.popular ? 'border-primary/30 relative' : 'hover:border-primary/50 transition-all'}`}>
                  {service.popular && (
                    <div className="absolute -top-3 right-6 bg-primary text-background-dark text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Most Popular</div>
                  )}
                  <div className="aspect-video rounded-md overflow-hidden mb-6">
                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" src={service.img} alt={service.title} />
                  </div>
                  <div className="px-6 pb-8">
                    <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {service.desc}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-primary font-bold">{service.price}</span>
                      <ArrowRight className="text-primary group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Teaser */}
        <section className="relative py-24 px-6 lg:px-20 overflow-hidden bg-navy-deep/20">
          <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
            <div className="lg:w-1/2 flex flex-col gap-6">
              <h2 className="text-4xl font-bold text-white">The Platinum Gallery</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Words can't describe the depth of shine we achieve. Explore our collection of flawlessly restored exotics, luxury SUVs, and classic masterpieces.
              </p>
              <div className="flex flex-col gap-4">
                {['4K Detail Snapshots', 'Before & After Comparisons', 'Customer Video Testimonials'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle className="text-primary" size={20} />
                    <span className="text-white">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/gallery" className="mt-4 flex items-center gap-2 text-primary font-bold uppercase tracking-widest group">
                Enter Gallery
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </Link>
            </div>
            <div className="lg:w-1/2 grid grid-cols-2 gap-4">
              <div className="space-y-4 pt-12">
                <img className="w-full rounded-xl shadow-lg hover:scale-[1.02] transition-transform" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA6QEQzO5n7uwxo6-Jsptx6Z7SW6gwA3P3uolhxCUBz_aTurql2716Bc_25dOkCnsLO6Qz5w9wYRyT7JCh0ju7140BnshCkwNlWKxLl_gyrTXt7hyNaZX6EPVRr6NfA-fD3c6K1bpZ0sSujtZUjrrG43eIOdPdTigsOKV5yiZJcUbEf69GDRBSKY-Fjj0Wqwa_Z9X36gpBIFGkZ-qvezYwFOnoN8mIhW_UdSghKNr26m9oGKJSYBZ1UiWon0Zca07jZ4US_84XfzA" alt="Gallery 1" />
                <img className="w-full rounded-xl shadow-lg hover:scale-[1.02] transition-transform" src="https://lh3.googleusercontent.com/aida-public/AB6AXuApE1oBww8mC_OR1cI6XyuSNinZc_4rwGAKF-tfzjls3B1RIDAD2dcO-Eq1QsUy9NHTO_AYUYjnJ4w8N4yysjOsdvH72EhvSUds9wzi4fl34oFhKoPhsvafJzeqKIl4Z3v7mi4V8Jh9XSV-FIXviWf37a02ExW0-Nu4qns9Ty3V6WKulVArEpSgAtDmVamR1mrGcVFPuQAME94fbQ6AK1TE_JzVaGrq-vtsdbQurwiEDpEFL2dF3MPIQcfK6pZL_255fy-qUp56Ew" alt="Gallery 2" />
              </div>
              <div className="space-y-4">
                <img className="w-full rounded-xl shadow-lg hover:scale-[1.02] transition-transform" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdIuPDciM5xRGq_EsmLbEs2wR7iz3DhGEpO81FHbo6CBuRDQv5lS44FaGHRTLs_LtnNWqlJE769Qwmje6ItqDD73QSFkle7NM8kMjxnz_yLA8mTL1ZLcZkGnMReP42MtuBdxqSWEOO0QNoAysFmW6y8KhrVy_J1HLGGTxBsViBXr83zpzWj5jYG7BVcoy-xGM-pdTG7OeixWFlvU8gnhVsdZ8E9CvdHWl52Dr9QPdxz9c03EWO1Vceey7vcki-h78wFYC3kYx2HA" alt="Gallery 3" />
                <img className="w-full rounded-xl shadow-lg hover:scale-[1.02] transition-transform" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCU-Ad_H5XaOUYT7rcnAKOnWB2mfimetsuQSIrVk02lmA1xtNVoNyVUnO-u0iO53qZdvIIAPOe_Evj5UD8qvIzOyQhuPH3onezXsErTjh_1rYEGlM39ObhIWgMV9cwF89hdQ769O45ET2KOkOoVMJCuYALBwCZWdRgYbKdWdwWWcTtztLEjdaJP8iMV-W_OpdxikdHpaUZECrvxpyKRuSeukAURio99gnRvdMpn9amPF4QcLZfJF9G8D5r8EMpM-1ShBQJ7vBT8g" alt="Gallery 4" />
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 px-6 lg:px-20">
          <div className="max-w-5xl mx-auto glass-card rounded-xl p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Ready for the Showroom Glow?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
              Limited detailing slots available this week. Book now and get a complimentary ceramic windshield treatment.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link to="/book" className="bg-primary text-background-dark px-12 py-5 rounded-full font-black text-xl neon-glow text-center">
                SECURE MY SLOT
              </Link>
              <Link to="/contact" className="flex items-center justify-center gap-3 px-12 py-5 rounded-full border border-white/20 text-white font-bold text-xl hover:bg-white/5 transition-all">
                <Phone size={24} />
                CALL SPECIALIST
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
