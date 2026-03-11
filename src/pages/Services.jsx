import { Helmet } from 'react-helmet-async';
import { Diamond, Shield, Droplets, CheckCircle, Car, ArrowRight, ShieldCheck, Waves, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const packages = [
    {
      name: 'Interior Detail',
      price: '$150+',
      stage: 'Stage 1',
      icon: <Car className="text-primary" size={40} />,
      desc: 'Deep steam cleaning and conditioning for all surfaces. Removes stains, odors, and allergens.',
      features: ['Deep Vacuum & Steam', 'Leather Conditioning', 'UV Dashboard Protection']
    },
    {
      name: 'Full Detail',
      price: '$299+',
      stage: 'Stage 2',
      popular: true,
      icon: <Car className="text-primary" size={40} />,
      desc: 'The complete makeover. Combines intensive interior care with high-gloss exterior protection.',
      features: ['Foam Wash & Carnauba Wax', 'Clay Bar Treatment', 'Wheel & Tire Rejuvenation']
    },
    {
      name: 'Paint Correction',
      price: '$450+',
      stage: 'Stage 3',
      icon: <Sparkles className="text-primary" size={40} />,
      desc: 'Removing swirls, scratches, and oxidation to restore original clarity and depth to your paint.',
      features: ['Swirl & Scratch Removal', 'Multi-Stage Buffing', 'Mirror Finish Polish']
    },
    {
      name: 'Ceramic Coating',
      price: '$699+',
      stage: 'Stage 4',
      icon: <Shield className="text-primary" size={40} />,
      desc: 'The ultimate shield. Permanent liquid polymer that bonds to paint for years of hydrophobic protection.',
      features: ['3-5 Year Warranty', 'Hydrophobic Finish', 'Chemical Resistance']
    }
  ];

  const benefits = [
    {
      title: 'Permanent Protection',
      desc: 'Unlike wax that wears off in weeks, ceramic coating provides years of durable defense against the elements.',
      icon: <ShieldCheck className="text-primary" size={24} />
    },
    {
      title: 'Extreme Hydrophobics',
      desc: 'Water and dirt simply slide off, making your maintenance washes 10x faster and easier.',
      icon: <Waves className="text-primary" size={24} />
    },
    {
      title: 'Unrivaled Depth',
      desc: 'Achieve a mirror-like shine that enhances the color and clarity of your factory paint.',
      icon: <Sparkles className="text-primary" size={24} />
    }
  ];

  return (
    <div className="bg-background-dark min-h-screen text-slate-100 antialiased font-display">
      <Helmet>
        <title>Services | Platinum Detailing</title>
        <meta name="description" content="Elite Detailing At Your Doorstep. Experience the ultimate in automotive rejuvenation." />
      </Helmet>

      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-20">
        {/* Hero Section */}
        <section className="mb-20 text-center lg:text-left flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 space-y-6">
            <span className="inline-block rounded-full bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-primary border border-primary/20">
              Premium Car Care
            </span>
            <h1 className="text-5xl font-bold leading-[1.1] text-white lg:text-7xl">
              Elite Detailing <br/><span className="text-primary">At Your Doorstep</span>
            </h1>
            <p className="max-w-2xl text-lg text-slate-400">
              Experience the ultimate in automotive rejuvenation. From ceramic coatings to deep interior restoration, we bring showroom quality to your driveway.
            </p>
            <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
              <button onClick={() => document.getElementById('core-services').scrollIntoView({ behavior: 'smooth' })} className="rounded-full bg-primary px-8 py-4 text-sm font-bold text-background-dark hover:shadow-[0_0_20px_rgba(0,191,255,0.4)] transition-all">
                View All Packages
              </button>
              <Link to="/contact" className="rounded-full border border-navy-accent bg-transparent px-8 py-4 text-sm font-bold text-white hover:bg-navy-accent transition-all">
                Contact Specialist
              </Link>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md lg:max-w-none">
            <div className="aspect-video w-full rounded-xl bg-navy-deep border border-navy-accent overflow-hidden shadow-2xl relative group">
              <div className="absolute inset-0 bg-gradient-to-tr from-background-dark/60 to-transparent"></div>
              <img alt="Luxury Car" className="h-full w-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTVhw3n1n4VIBs7ENpFmOZVqwOmHz8NgqKXUMJq9FrVqmCo4XBQ-DIX2ygQXnLNBTESFjcUxMmdC48d7YR3LNY7G_cnG9xKMaJOj3MLYpmqqPINpnmaaYZKlfHqm1DKzRwsHuszZ-2Bd0vnpGHLqKQvKb1qAdAPtNUYuA5NV6CuBgDfxHBPlyus1sDQ_2C0oKLI5bFYnQDCtYBRu3l4DS9poYjhgf5dfXPUkfVpslNc39NyZGbR224AW94PxBcqw90AEiV9_ed-Q"/>
            </div>
          </div>
        </section>

        {/* Core Services Grid */}
        <section id="core-services" className="mb-24">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-bold text-white">Our Core Services</h2>
              <p className="mt-2 text-slate-400">Tailored maintenance for every vehicle type.</p>
            </div>
            <div className="flex gap-2">
              <span className="h-1 w-12 rounded-full bg-primary"></span>
              <span className="h-1 w-4 rounded-full bg-navy-accent"></span>
              <span className="h-1 w-4 rounded-full bg-navy-accent"></span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {packages.map((pkg, idx) => (
              <div key={idx} className={`group flex flex-col rounded-xl border ${pkg.popular ? 'border-2 border-primary shadow-[0_0_20px_rgba(0,191,255,0.1)]' : 'border-navy-accent bg-navy-deep'} p-8 transition-all hover:border-primary/50 relative`}>
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-[10px] font-black uppercase tracking-widest text-background-dark">
                    Most Popular
                  </div>
                )}
                <div className="mb-6 flex items-center justify-between">
                  {pkg.icon}
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{pkg.stage}</span>
                </div>
                <h3 className="text-xl font-bold text-white">{pkg.name}</h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-400">{pkg.desc}</p>
                <div className="my-8">
                  <span className="text-4xl font-bold text-white">{pkg.price}</span>
                  <span className="text-xs font-medium text-slate-500 block mt-1 uppercase">Starting Price</span>
                </div>
                <ul className="mb-8 space-y-3 text-sm text-slate-300">
                  {pkg.features.map(f => (
                    <li key={f} className="flex items-center gap-2">
                      <CheckCircle className="text-primary" size={18} />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link to="/book" className={`mt-auto w-full rounded-full py-3 text-sm font-bold text-center transition-all ${pkg.popular ? 'bg-primary text-background-dark hover:brightness-110' : 'bg-navy-accent text-white hover:bg-primary hover:text-background-dark'}`}>
                  Book This Service
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* Feature Spotlight */}
        <section className="mb-24 rounded-xl bg-navy-accent/20 border border-navy-accent p-1">
          <div className="flex flex-col lg:flex-row overflow-hidden rounded-xl">
            <div className="w-full lg:w-1/2 min-h-[400px] relative">
              <img alt="Ceramic Coating Car" className="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200" />
              <div className="absolute inset-0 bg-gradient-to-r from-background-dark/80 via-transparent to-transparent"></div>
            </div>
            <div className="w-full lg:w-1/2 p-12 flex flex-col justify-center bg-navy-deep">
              <h3 className="text-3xl font-bold text-white mb-6">Why Choose Ceramic Coating?</h3>
              <div className="space-y-6">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/20 text-primary">
                      {benefit.icon}
                    </div>
                    <div>
                      <h4 className="font-bold text-white">{benefit.title}</h4>
                      <p className="text-sm text-slate-400">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-10">
                <Link to="/contact" className="rounded-full bg-primary px-8 py-3 text-sm font-bold text-background-dark hover:shadow-[0_0_15px_rgba(0,191,255,0.3)] transition-all">
                  Inquire About Ceramic Packages
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mb-24 rounded-xl bg-gradient-to-br from-primary to-navy-accent p-12 text-center lg:p-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 h-64 w-64 rounded-full bg-white/10 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 h-64 w-64 rounded-full bg-background-dark/30 blur-3xl"></div>
          <div className="relative z-10 flex flex-col items-center gap-8">
            <h2 className="text-4xl font-bold tracking-tight text-background-dark md:text-5xl lg:max-w-3xl font-display">
              Ready to give your vehicle the platinum treatment?
            </h2>
            <p className="max-w-xl text-lg font-medium text-background-dark/80">
              Schedule your appointment today. We come to your home or office with everything needed to transform your ride.
            </p>
            <Link to="/book" className="rounded-full bg-background-dark px-10 py-4 text-lg font-bold text-white hover:scale-105 transition-transform shadow-xl">
              Book Your Transformation
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Services;
