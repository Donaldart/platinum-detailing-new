import { Helmet } from 'react-helmet-async';
import { Calendar, Hexagon, Zap, MapPin, CheckCircle, Car, User, Clock, AlertTriangle, ShieldCheck, Star } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const Booking = () => {
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState('Full Platinum Detail');
  const [price, setPrice] = useState(299);

  const services = [
    { name: 'Interior Detail', price: 150, stage: 'Stage 1' },
    { name: 'Full Platinum Detail', price: 299, stage: 'Stage 2', popular: true },
    { name: 'Paint Correction', price: 450, stage: 'Stage 3' },
    { name: 'Ceramic Coating', price: 699, stage: 'Stage 4' }
  ];

  const handleServiceSelect = (service) => {
    setSelectedService(service.name);
    setPrice(service.price);
  };

  return (
    <div className="bg-background-dark min-h-screen text-slate-100 antialiased font-display">
      <Helmet>
        <title>Book Your Session | Platinum Detailing</title>
        <meta name="description" content="Reserve your elite detailing session. Mobile service at your doorstep." />
      </Helmet>

      <main className="mx-auto max-w-7xl px-6 py-12 lg:px-20">
        <div className="mb-12 flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="text-4xl font-bold text-white lg:text-6xl">Secure Your <span className="text-primary">Session</span></h1>
          <p className="mt-4 max-w-2xl text-slate-400">Complete the form below to book your premium detailing service. We'll bring the showroom glow to your driveway.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-10">
            {/* Step 1: Service Selection */}
            <section className="rounded-2xl border border-navy-accent bg-navy-deep p-8 shadow-xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-background-dark font-bold">1</div>
                <h3 className="text-xl font-bold text-white">Select Your Service</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {services.map((s) => (
                  <button
                    key={s.name}
                    onClick={() => handleServiceSelect(s)}
                    className={`relative flex flex-col p-6 rounded-xl border-2 transition-all text-left ${
                      selectedService === s.name 
                      ? 'border-primary bg-primary/5 shadow-[0_0_15px_rgba(0,191,255,0.1)]' 
                      : 'border-navy-accent bg-background-dark hover:border-primary/50'
                    }`}
                  >
                    {s.popular && (
                      <span className="absolute -top-3 right-4 rounded-full bg-primary px-3 py-0.5 text-[10px] font-black uppercase text-background-dark">Most Popular</span>
                    )}
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-bold text-lg text-white">{s.name}</span>
                      {selectedService === s.name && <CheckCircle className="text-primary" size={20} />}
                    </div>
                    <span className="text-2xl font-black text-primary">${s.price}</span>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">{s.stage}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Step 2: Vehicle Information */}
            <section className="rounded-2xl border border-navy-accent bg-navy-deep p-8 shadow-xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-background-dark font-bold">2</div>
                <h3 className="text-xl font-bold text-white">Vehicle Details</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Year</label>
                  <input className="w-full rounded-xl border border-navy-accent bg-background-dark p-4 outline-none focus:border-primary text-white" placeholder="2024" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Make</label>
                  <input className="w-full rounded-xl border border-navy-accent bg-background-dark p-4 outline-none focus:border-primary text-white" placeholder="Porsche" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Model</label>
                  <input className="w-full rounded-xl border border-navy-accent bg-background-dark p-4 outline-none focus:border-primary text-white" placeholder="911 GT3" />
                </div>
              </div>
            </section>

            {/* Step 3: Contact & Location */}
            <section className="rounded-2xl border border-navy-accent bg-navy-deep p-8 shadow-xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-background-dark font-bold">3</div>
                <h3 className="text-xl font-bold text-white">Location & Contact</h3>
              </div>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                    <input className="w-full rounded-xl border border-navy-accent bg-background-dark p-4 outline-none focus:border-primary text-white" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Phone Number</label>
                    <input className="w-full rounded-xl border border-navy-accent bg-background-dark p-4 outline-none focus:border-primary text-white" placeholder="(555) 000-0000" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Service Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-4 text-slate-500" size={20} />
                    <input className="w-full rounded-xl border border-navy-accent bg-background-dark p-4 pl-12 outline-none focus:border-primary text-white" placeholder="Unit, Street, City, ZIP" />
                  </div>
                </div>
              </div>
            </section>

            {/* Step 4: Appointment Selection */}
            <section className="rounded-2xl border border-navy-accent bg-navy-deep p-8 shadow-xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-background-dark font-bold">4</div>
                <h3 className="text-xl font-bold text-white">Preferred Schedule</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Preferred Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-4 top-4 text-slate-500" size={20} />
                    <input type="date" className="w-full rounded-xl border border-navy-accent bg-background-dark p-4 pl-12 outline-none focus:border-primary text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-400 uppercase tracking-widest">Preferred Time</label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-4 text-slate-500" size={20} />
                    <select className="w-full rounded-xl border border-navy-accent bg-background-dark p-4 pl-12 outline-none focus:border-primary text-white appearance-none">
                      <option>Morning (8:00 AM - 12:00 PM)</option>
                      <option>Afternoon (1:00 PM - 5:00 PM)</option>
                    </select>
                  </div>
                </div>
              </div>
            </section>

            <div className="pt-6">
              <button className="w-full rounded-full bg-primary py-6 text-xl font-black text-background-dark shadow-[0_0_30px_rgba(0,191,255,0.3)] hover:scale-[1.02] transition-transform">
                CONFIRM RESERVATION
              </button>
            </div>
          </div>

          {/* Booking Summary Sidebar */}
          <aside className="space-y-8">
            <div className="rounded-2xl border border-white/10 bg-white p-8 text-background-dark shadow-2xl sticky top-24">
              <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-6">Booking Summary</h4>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium text-slate-500">Selected Package</span>
                  <span className="font-bold">{selectedService}</span>
                </div>
                <div className="flex justify-between items-center text-sm border-t border-slate-100 pt-4">
                  <span className="font-medium text-slate-500">Service Area</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="font-bold">Available</span>
                  </div>
                </div>
                <div className="pt-6 border-t-2 border-dashed border-slate-200">
                  <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Total Estimate</span>
                    <span className="text-4xl font-black text-blue-600">${price}.00</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100 italic text-xs text-slate-600">
                  <Star className="text-yellow-400 shrink-0" size={16} fill="currentColor" />
                  "The most thorough mobile detailing experience I've ever had. Truly platinum level."
                </div>
                <div className="flex items-center gap-3 justify-center pt-2">
                  <ShieldCheck className="text-primary" size={20} />
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Platinum Satisfaction Guarantee</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-navy-accent bg-navy-deep p-8">
              <div className="flex items-center gap-4 text-white">
                <AlertTriangle className="text-primary" size={24} />
                <div>
                  <p className="text-sm font-bold">Limited Availability</p>
                  <p className="text-[11px] text-slate-500">Only 3 slots left for this week. Book now to secure your preferred time.</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Booking;
