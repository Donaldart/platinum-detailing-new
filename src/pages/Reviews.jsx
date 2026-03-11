import { Helmet } from 'react-helmet-async';
import { Star, Verified, Quote } from 'lucide-react';

const Reviews = () => {
  const reviews = [
    {
      name: 'Victoria Sands',
      vehicle: 'Aston Martin DBS',
      text: "Beyond detailing—this is automotive preservation. The Platinum team in Albuquerque treated my car with incredible respect. The ceramic finish is otherworldly.",
      rating: 5
    },
    {
      name: 'Dr. Aaron Martinez',
      vehicle: 'Tesla Model S Plaid',
      text: "Convenient and high-tech. Their mobile unit is more equipped than most shops I've seen. The paint correction removed every swirl mark. 10/10.",
      rating: 5
    },
    {
      name: 'Julian Thorne',
      vehicle: 'Range Rover SV',
      text: "I've used many detailers, but Platinum's attention to the smallest interior crevices is what sets them apart. Truly an elite service for New Mexico.",
      rating: 5
    }
  ];

  return (
    <div className="py-20 px-6 lg:px-20 bg-background-dark">
      <Helmet>
        <title>Client Testimonials | Platinum Mobile Detailing</title>
      </Helmet>

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-5xl lg:text-7xl font-black text-white font-display uppercase italic tracking-[0.05em] mb-6">
            Elite <span className="text-primary text-glow">Feedback</span>
          </h1>
          <p className="text-slate-400 text-xl font-light max-w-2xl mx-auto">Hear from our community of luxury vehicle owners who demand nothing but the absolute best.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {reviews.map((rev, idx) => (
            <div key={idx} className="glass-card p-10 flex flex-col items-center text-center relative overflow-hidden group">
               <div className="absolute top-0 left-0 w-full h-1 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
               <Quote className="text-primary/20 w-16 h-16 mb-4" />
               <div className="flex text-primary mb-6">
                 {[...Array(rev.rating)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
               </div>
               <p className="text-slate-200 italic text-lg mb-8 leading-relaxed">"{rev.text}"</p>
               <div className="mt-auto">
                 <div className="flex items-center justify-center gap-2 mb-1">
                   <p className="text-white font-black uppercase tracking-widest">{rev.name}</p>
                   <Verified size={14} className="text-primary" />
                 </div>
                 <p className="text-primary text-xs font-bold font-display uppercase tracking-widest">{rev.vehicle}</p>
               </div>
            </div>
          ))}
        </div>

        <div className="glass-card p-12 lg:p-20 text-center border-primary/20 bg-navy-deep">
           <div className="inline-flex items-center gap-4 mb-8">
              <div className="h-0.5 w-12 bg-primary"></div>
              <h2 className="text-white font-black text-2xl font-display uppercase tracking-widest">Verify Our Status</h2>
              <div className="h-0.5 w-12 bg-primary"></div>
           </div>
           <p className="text-slate-400 mb-12 max-w-xl mx-auto italic font-light">
             We maintain a perfect 5.0 standing across all luxury service platforms in the Southwest. Join the elite club of protected vehicles today.
           </p>
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
              <div className="flex flex-col gap-2">
                 <span className="text-white font-black text-3xl">5.0</span>
                 <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em]">GOOGLE</span>
              </div>
              <div className="flex flex-col gap-2">
                 <span className="text-white font-black text-3xl">5.0</span>
                 <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em]">YELP</span>
              </div>
              <div className="flex flex-col gap-2">
                 <span className="text-white font-black text-3xl">100%</span>
                 <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em]">RELIABLE</span>
              </div>
              <div className="flex flex-col gap-2">
                 <span className="text-white font-black text-3xl">0</span>
                 <span className="text-primary text-[10px] font-bold uppercase tracking-[0.3em]">DEFECTS</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Reviews;
