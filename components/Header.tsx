import React from 'react';
import { Compass, ShoppingBag } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 rounded-lg text-white shadow-lg shadow-blue-500/20">
            <ShoppingBag size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700">
              GeoFind
            </h1>
            <p className="text-xs text-slate-500 font-medium">Product & Place Discovery</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
                <Compass size={16} className="text-blue-500"/>
                <span>Maps Grounding Active</span>
            </div>
        </div>
      </div>
    </header>
  );
};
