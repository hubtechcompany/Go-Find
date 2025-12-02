import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { PlaceCard } from './components/PlaceCard';
import { SponsoredCard } from './components/SponsoredCard';
import { searchProductsAndPlaces } from './services/gemini';
import { SearchResult, ViewState, LocationState } from './types';
import { Search, MapPin, Loader2, AlertCircle, LocateFixed, Coffee, ShoppingCart, Utensils, Wrench, Hotel, Dumbbell, Pill, Ticket, Trees, Shirt, Laptop, Palette } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [viewState, setViewState] = useState<ViewState>(ViewState.IDLE);
  const [results, setResults] = useState<SearchResult | null>(null);
  const [location, setLocation] = useState<LocationState>({
    latitude: 0,
    longitude: 0,
    loading: true,
    error: undefined
  });

  // Fetch location on mount
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocation(prev => ({ ...prev, loading: false, error: 'Geolocation not supported' }));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          loading: false
        });
      },
      (error) => {
        setLocation(prev => ({ 
          ...prev, 
          loading: false, 
          error: 'Location access denied. Results may be less accurate.' 
        }));
      }
    );
  }, []);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;

    setViewState(ViewState.LOADING);
    setResults(null);

    try {
      const locationData = location.error ? undefined : {
        latitude: location.latitude,
        longitude: location.longitude
      };
      
      const result = await searchProductsAndPlaces(query, locationData);
      setResults(result);
      setViewState(ViewState.RESULTS);
    } catch (error) {
      setViewState(ViewState.ERROR);
    }
  };

  const categories = [
    { icon: <Utensils size={24}/>, title: "Restaurants", query: "Best rated restaurants near me" },
    { icon: <Coffee size={24}/>, title: "Cafes", query: "Cozy coffee shops with wifi near me" },
    { icon: <ShoppingCart size={24}/>, title: "Groceries", query: "Supermarkets and grocery stores nearby" },
    { icon: <Shirt size={24}/>, title: "Fashion", query: "Clothing boutiques and shoe stores nearby" },
    { icon: <Laptop size={24}/>, title: "Electronics", query: "Electronics and gadget stores nearby" },
    { icon: <Wrench size={24}/>, title: "Services", query: "Reliable home repair services nearby" },
    { icon: <Hotel size={24}/>, title: "Hotels", query: "Top rated hotels and lodgings nearby" },
    { icon: <Dumbbell size={24}/>, title: "Gyms", query: "Gyms and fitness centers nearby" },
    { icon: <Pill size={24}/>, title: "Pharmacy", query: "Pharmacies open now nearby" },
    { icon: <Palette size={24}/>, title: "Arts", query: "Museums and art galleries nearby" },
    { icon: <Ticket size={24}/>, title: "Fun", query: "Entertainment and fun activities nearby" },
    { icon: <Trees size={24}/>, title: "Parks", query: "Beautiful parks and outdoor spots nearby" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Header />

      <main className="flex-grow w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Search Section - Always visible but compact when results exist */}
        <div className={`transition-all duration-500 ease-in-out ${viewState === ViewState.IDLE ? 'py-16' : 'py-4'}`}>
          <div className="max-w-3xl mx-auto text-center">
            {viewState === ViewState.IDLE && (
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight animate-fade-in-up">
                Discover local Products, Serves & <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">trusted reviews.</span>
              </h2>
            )}
            
            <form onSubmit={handleSearch} className="relative group z-20 mx-auto max-w-2xl">
              <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="relative flex items-center bg-white rounded-full shadow-lg border border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 overflow-hidden p-1.5 transition-all">
                <div className="pl-4 text-slate-400">
                  <Search size={22} />
                </div>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="What are you looking for today?"
                  className="flex-1 px-4 py-3 text-base md:text-lg outline-none text-slate-800 placeholder:text-slate-400 bg-transparent"
                />
                <button
                  type="submit"
                  disabled={viewState === ViewState.LOADING}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-medium transition-all disabled:opacity-70 flex items-center gap-2 shadow-md hover:shadow-lg active:scale-95"
                >
                  {viewState === ViewState.LOADING ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <span>Search</span>
                  )}
                </button>
              </div>
            </form>

            {/* Location Status */}
            <div className="mt-4 flex items-center justify-center gap-2 text-xs md:text-sm animate-fade-in-up" style={{animationDelay: '0.1s'}}>
              {location.loading ? (
                <span className="text-slate-500 flex items-center gap-1.5 bg-slate-100 px-3 py-1.5 rounded-full">
                  <Loader2 size={12} className="animate-spin" /> Locating you...
                </span>
              ) : location.error ? (
                <span className="text-amber-600 flex items-center gap-1.5 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
                  <AlertCircle size={14} /> {location.error}
                </span>
              ) : (
                <span className="text-emerald-700 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100 font-medium">
                  <LocateFixed size={14} /> Using current location
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Content Area */}
        {viewState === ViewState.ERROR && (
          <div className="text-center py-12 animate-fade-in-up">
            <div className="inline-flex bg-red-50 p-6 rounded-full text-red-500 mb-4 shadow-sm border border-red-100">
              <AlertCircle size={40} />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">Oops! Something went wrong</h3>
            <p className="text-slate-600 max-w-md mx-auto">We couldn't process your request right now. Please check your connection or try a different search.</p>
            <button onClick={() => setViewState(ViewState.IDLE)} className="mt-6 text-blue-600 font-medium hover:underline">Go back home</button>
          </div>
        )}

        {viewState === ViewState.RESULTS && results && (
          <div className="space-y-8 animate-fade-in-up pb-12">
            
            {/* AI Summary Card */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden ring-1 ring-slate-900/5">
              <div className="bg-slate-50/80 backdrop-blur border-b border-slate-100 px-6 py-4 flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse shadow-sm shadow-blue-500/50"></div>
                <h3 className="font-semibold text-slate-800 text-lg">AI Smart Summary</h3>
              </div>
              <div className="p-6 md:p-8 prose prose-slate max-w-none prose-p:text-slate-600 prose-headings:text-slate-800 prose-a:text-blue-600 prose-strong:text-slate-800">
                <ReactMarkdown>{results.text}</ReactMarkdown>
              </div>
            </div>

            {/* Places Grid */}
            {results.groundingChunks.filter(c => c.maps).length > 0 ? (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    <MapPin className="text-red-500 fill-red-100 animate-subtle-bounce" />
                    Top Locations
                  </h3>
                  <span className="text-sm text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
                    {results.groundingChunks.filter(c => c.maps).length} results found
                  </span>
                </div>
                
                {/* Sponsored Card inserted here */}
                <div className="mb-6">
                  <SponsoredCard />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {results.groundingChunks.map((chunk, index) => (
                    <PlaceCard key={index} chunk={chunk} />
                  ))}
                </div>
              </div>
            ) : (
               <div className="bg-blue-50 border border-blue-100 rounded-xl p-8 text-center">
                 <p className="text-blue-800 font-medium">No specific map locations returned.</p>
                 <p className="text-blue-600 text-sm mt-1">Try a more specific query like "Italian restaurants in downtown"</p>
               </div>
            )}
          </div>
        )}

        {/* Categories Grid (Idle State) */}
        {viewState === ViewState.IDLE && (
          <div className="animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <h3 className="text-center text-slate-400 font-medium uppercase tracking-widest text-xs mb-8">Browse Categories</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {categories.map((cat, i) => (
                <button 
                  key={i}
                  onClick={() => {
                     setQuery(cat.query);
                     // Optional: auto-search
                  }}
                  className="group flex flex-col items-center justify-center p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md hover:border-blue-200 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="text-slate-400 group-hover:text-blue-500 group-hover:scale-110 transition-all duration-300 mb-3 bg-slate-50 group-hover:bg-blue-50 p-3 rounded-xl">
                    {cat.icon}
                  </div>
                  <span className="font-semibold text-slate-700 group-hover:text-slate-900 text-sm">{cat.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}

      </main>

      <footer className="bg-white border-t border-slate-200 py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-slate-500 text-sm mb-2">© {new Date().getFullYear()} GeoFind.</p>
          <p className="text-slate-400 text-xs">Powered by HubTech</p>
        </div>
      </footer>
    </div>
  );
};

export default App;