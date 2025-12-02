import React from 'react';
import { Star, MapPin, ExternalLink, Sparkles } from 'lucide-react';

export const SponsoredCard: React.FC = () => {
  return (
    <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-50 rounded-2xl shadow-sm border border-amber-200 overflow-hidden relative group transition-all hover:shadow-md">
      {/* Badge */}
      <div className="absolute top-0 right-0 bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1.5 rounded-bl-xl z-10 shadow-sm">
        Sponsored
      </div>

      <div className="flex flex-col md:flex-row">
        {/* Image Section */}
        <div className="md:w-1/3 h-48 md:h-auto relative overflow-hidden">
          <img 
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop" 
            alt="Featured Place" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent md:hidden"></div>
          <div className="absolute bottom-3 left-3 text-white font-bold md:hidden">
            The Daily Grind
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 md:w-2/3 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={16} className="text-amber-500 fill-amber-500 animate-pulse" />
            <span className="text-xs font-bold text-amber-600 uppercase tracking-widest">Featured Partner</span>
          </div>

          <h3 className="text-2xl font-bold text-slate-900 mb-2 hidden md:block">The Daily Grind Cafe</h3>
          
          <div className="flex items-center gap-2 mb-3">
             <div className="flex text-amber-500">
                {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
             </div>
             <span className="text-sm text-slate-700 font-semibold">5.0</span>
             <span className="text-sm text-slate-500">(2.4k reviews)</span>
          </div>

          <p className="text-slate-600 mb-5 text-sm leading-relaxed">
            Voted #1 Coffee Shop in the city! Experience our award-winning artisanal blends and fresh, house-made pastries. 
            <span className="font-semibold text-amber-700 block mt-1">Show this ad for 20% off your first order!</span>
          </p>

          <div className="flex flex-wrap gap-3 mt-auto">
            <button className="flex-1 md:flex-none bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-lg shadow-slate-900/10">
              <MapPin size={16} /> Visit Now
            </button>
            <button className="flex-1 md:flex-none bg-white hover:bg-amber-50 text-slate-700 border border-slate-200 hover:border-amber-200 px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors flex items-center justify-center gap-2">
              <ExternalLink size={16} /> Website
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};