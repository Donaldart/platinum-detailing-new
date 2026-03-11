import { Helmet } from 'react-helmet-async';
import { Maximize2, Star, CheckCircle, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Gallery = () => {
  const [activeTab, setActiveTab] = useState('All');

  const categories = ['All', 'Paint Correction', 'Ceramic Coating', 'Interior Detailing'];

  const projects = [
    {
      title: '911 GT3 RS Restoration',
      category: 'Paint Correction',
      desc: 'Multi-stage correction and dual-layer ceramic coating for ultimate track protection.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3ngMyLZNGn00DbIY3XOQUmzBgy1i2Kv_x5PDYUzccld8ob91-vW4ELUSoXLP3uhIYAanUUSPzvMA5Cxkno20XKO8Ax9lF2F1UW00l9oNC01JrymkkK-2Fugcvq3jQ9o101pFveJuBzbkjsl88GOFZlov4i7vyVMl6y_tHKc6lIpzWpLeiEr8NkPJtWzp4ibkeQ2kCfXJrd19pV3e_OkpLS7hOFWfJ3c5JKD2mSgxh86rxG2AzbmAhZceuDunwa23noqcl2izm6Q'
    },
    {
      title: 'G-Wagon Matte Finish',
      category: 'Ceramic Coating',
      desc: 'Specialized ceramic infusion designed specifically for matte paint finishes.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCDJyMB5nK5SpXcatZFM2qOOP-rdiSZbNtgK_jhpc0axkbWHXet0SUV4AgIlnD1StrqPjAKfo1i0sZ9CUprj6Hc7rOpSrpDMe88zaBB-z3PPrDccJKETi4Ba7PoE67_pMIX7ZMyL9RPdPvfEd2HWlz_VbdMvFWLFS7VCflBRMkepRayQI_g6-Rfay-QA-N_Whvzt7ap5u9G0ykD4abBWYWOHBhcUJy-55Of2OLBP7E_OOKZ6_lGUv6vVYggnJWUIPFmxLdiDpv5Ww'
    },
    {
      title: 'Vintage Ferrari Revival',
      category: 'Interior Detailing',
      desc: 'Deep cleaning and surgical preservation of classic Connolly leather cockpit.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBSPipUyxJekarmXoJxKMVJbqiYUEPaIkbmKHvvRDC6Q38qkaet6DQoJHP97kPgf99ZAKiK_I-gwyZs-F3-iBZiY_sMfQjCopNenDZnf1AU-7gWxQDOwkJREcUYPLTIE-uMziEmzzDecMj3-RKb426TNF0SKPb_37e-q9wJrzgdtTSb1iF6QyvMQx5XqqNpda36kAAW9NphmrRLhnXlUW2JmdQ1jzG5J59vRZfFeBO5wlybbbrsPeFa7XU3d2XAVlB3jBvSnBdfhQ'
    },
    {
      title: 'Tesla Model S Plaid',
      category: 'Ceramic Coating',
      desc: 'Complete surface decontamination and 5-year hydrophobic shield application.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCU-Ad_H5XaOUYT7rcnAKOnWB2mfimetsuQSIrVk02lmA1xtNVoNyVUnO-u0iO53qZdvIIAPOe_Evj5UD8qvIzOyQhuPH3onezXsErTjh_1rYEGlM39ObhIWgMV9cwF89hdQ769O45ET2KOkOoVMJCuYALBwCZWdRgYbKdWdwWWcTtztLEjdaJP8iMV-W_OpdxikdHpaUZECrvxpyKRuSeukAURio99gnRvdMpn9amPF4QcLZfJF9G8D5r8EMpM-1ShBQJ7vBT8g'
    }
  ];

  const filteredProjects = activeTab === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeTab);

  return (
    <div className="bg-background-dark min-h-screen text-slate-100 antialiased font-display">
      <Helmet>
        <title>Transformation Gallery | Platinum Detailing</title>
        <meta name="description" content="Visual Excellence - Witness the Platinum Difference." />
      </Helmet>

      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-20">
        {/* Gallery Hero */}
        <section className="mb-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="max-w-3xl space-y-6">
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary border border-primary/20">
                Visual Excellence
              </span>
              <h1 className="text-5xl font-bold leading-[1.1] text-white lg:text-7xl">
                The Platinum <br/><span className="text-primary italic">Transformation</span>
              </h1>
              <p className="text-lg text-slate-400">
                Witness the power of precision. Every vehicle we touch undergoes a complete visual and protective evolution.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="rounded-2xl border border-navy-accent bg-navy-deep p-6 text-center">
                <p className="text-3xl font-bold text-white">500+</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-1">Cars Perfected</p>
              </div>
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center">
                <p className="text-3xl font-bold text-primary">5.0</p>
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mt-1">Google Rating</p>
              </div>
            </div>
          </div>
        </section>

        {/* Category Tabs */}
        <section className="mb-12">
          <div className="flex flex-wrap gap-4 border-b border-navy-accent pb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`rounded-full px-6 py-2 text-sm font-bold transition-all ${
                  activeTab === cat 
                  ? 'bg-primary text-background-dark shadow-[0_0_15px_rgba(0,191,255,0.3)]' 
                  : 'bg-navy-deep text-slate-400 border border-navy-accent hover:border-primary/50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {filteredProjects.map((project, idx) => (
              <div key={idx} className="group relative overflow-hidden rounded-2xl bg-navy-deep border border-navy-accent">
                <div className="aspect-video w-full overflow-hidden">
                  <img 
                    src={project.img} 
                    alt={project.title} 
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/20 to-transparent"></div>
                </div>
                <div className="p-8 relative">
                  <span className="absolute -top-12 left-8 rounded-full bg-primary/20 px-3 py-1 text-[10px] font-black uppercase tracking-widest text-primary border border-primary/30 backdrop-blur-md">
                    {project.category}
                  </span>
                  <div className="flex items-end justify-between">
                    <div>
                      <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                      <p className="mt-2 text-sm text-slate-400 max-w-sm">{project.desc}</p>
                    </div>
                    <button className="h-12 w-12 rounded-full border border-white/10 flex items-center justify-center bg-white/5 hover:bg-primary hover:text-background-dark transition-all">
                      <Maximize2 size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonial Spotlight */}
        <section className="mb-24 rounded-2xl bg-navy-deep border border-navy-accent p-12 lg:p-20 relative overflow-hidden">
          <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-transparent via-primary to-transparent"></div>
          <div className="flex flex-col items-center text-center space-y-8 relative z-10">
            <div className="flex gap-1 text-primary">
              {[...Array(5)].map((_, i) => <Star key={i} size={24} fill="currentColor" />)}
            </div>
            <h2 className="text-2xl italic font-medium text-white max-w-3xl leading-relaxed">
              "The transformation was unbelievable. My black Ferrari had swirl marks everywhere, and after the paint correction and ceramic coating, it looks better than the day I bought it from the showroom."
            </h2>
            <div>
              <p className="font-bold text-white">Dominic Toretto</p>
              <p className="text-sm text-primary uppercase tracking-widest mt-1">Luxury Collector</p>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mb-24 text-center">
          <div className="mx-auto max-w-4xl space-y-8">
            <h2 className="text-4xl font-bold text-white">Your vehicle is our next masterpiece.</h2>
            <p className="text-lg text-slate-400">
              Slots are limited to ensure every vehicle gets the absolute attention it deserves. Secure your session today.
            </p>
            <div className="flex justify-center gap-6 pt-4">
              <Link to="/book" className="rounded-full bg-primary px-12 py-5 text-lg font-black text-background-dark hover:shadow-[0_0_20px_rgba(0,191,255,0.4)] transition-all">
                BOOK YOUR SESSION
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Gallery;
