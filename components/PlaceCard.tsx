import React, { useState } from 'react';
import { GroundingChunk, ReviewSnippet } from '../types';
import { MapPin, Star, Navigation, Map as MapIcon, MessageSquare, ChevronDown, ChevronUp, User, Send, X, Plus } from 'lucide-react';

interface PlaceCardProps {
  chunk: GroundingChunk;
}

type Tab = 'overview' | 'map' | 'reviews';

export const PlaceCard: React.FC<PlaceCardProps> = ({ chunk }) => {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  
  // User Review State
  const [userReviews, setUserReviews] = useState<ReviewSnippet[]>([]);
  const [isWriting, setIsWriting] = useState(false);
  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);

  if (!chunk.maps) return null;

  const { maps } = chunk;
  
  // Improved Name Logic: API often returns 'title'. Fallback to 'displayName' or address.
  // This prevents "Location Result" from appearing when a valid name exists.
  const title = maps.title || maps.displayName || (maps.address ? maps.address.split(',')[0] : "Local Business");
  const address = maps.address || "";
  
  // Combine API reviews and User reviews
  const apiReviews = maps.placeAnswerSources?.reviewSnippets || [];
  const allReviews = [...userReviews, ...apiReviews];
  
  // Use address for the embedded map query if placeId isn't reliable for embed without key
  const mapQuery = encodeURIComponent(`${title} ${address}`);
  const mapUrl = `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;

  const handleSubmitReview = () => {
    if (!newReviewText.trim()) return;
    
    const newReview: ReviewSnippet = {
      author: "You",
      content: newReviewText,
      rating: newReviewRating
    };
    
    setUserReviews([newReview, ...userReviews]);
    setNewReviewText("");
    setNewReviewRating(5);
    setIsWriting(false);
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-300 flex flex-col ${expanded ? 'row-span-2' : ''}`}>
      
      {/* Card Header / Main Info */}
      <div className="p-5 cursor-pointer hover:bg-slate-50 transition-colors" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-full text-white shadow-sm flex-shrink-0 transition-colors ${expanded ? 'bg-blue-600' : 'bg-slate-800'}`}>
              <MapPin size={20} />
            </div>
            <div>
              <h3 className="font-bold text-lg text-slate-900 leading-tight">
                {title}
              </h3>
              <div className="flex items-center gap-1 mt-1">
                <div className="flex text-amber-400">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                </div>
                {maps.rating && <span className="text-xs font-medium text-slate-600 ml-1">{maps.rating}</span>}
                <span className="text-xs text-slate-400">• {allReviews.length > 0 ? `${allReviews.length} reviews` : 'See details'}</span>
              </div>
            </div>
          </div>
          <button className="text-slate-400 hover:text-blue-600 transition-colors">
            {expanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>
        </div>
        
        {!expanded && address && (
          <p className="mt-3 text-sm text-slate-500 line-clamp-1 ml-11">{address}</p>
        )}
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="border-t border-slate-100 bg-slate-50/50 flex-grow flex flex-col">
          
          {/* Tabs */}
          <div className="flex border-b border-slate-200 bg-white">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${activeTab === 'overview' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
              <Navigation size={16} /> Overview
            </button>
            <button 
              onClick={() => setActiveTab('map')}
              className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${activeTab === 'map' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
              <MapIcon size={16} /> Map
            </button>
            <button 
              onClick={() => setActiveTab('reviews')}
              className={`flex-1 py-3 text-sm font-medium flex items-center justify-center gap-2 border-b-2 transition-colors ${activeTab === 'reviews' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
            >
              <MessageSquare size={16} /> Reviews
            </button>
          </div>

          {/* Tab Content */}
          <div className="p-4 flex-grow">
            
            {activeTab === 'overview' && (
              <div className="space-y-4 animate-fade-in-up">
                {address && (
                  <div className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm">
                    <p className="text-xs text-slate-400 uppercase tracking-wide font-semibold mb-1">Address</p>
                    <p className="text-slate-700 text-sm">{address}</p>
                  </div>
                )}
                
                {allReviews.length > 0 && (
                   <div className="bg-blue-50 p-3 rounded-lg border border-blue-100">
                     <p className="text-xs text-blue-400 uppercase tracking-wide font-semibold mb-1">Top Highlight</p>
                     <p className="text-blue-900 text-sm italic">"{allReviews[0].content}"</p>
                   </div>
                )}

                <a 
                  href={maps.uri} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-full mt-2 bg-slate-900 hover:bg-slate-800 text-white py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Navigation size={16} />
                  Get Directions on Google Maps
                </a>
              </div>
            )}

            {activeTab === 'map' && (
              <div className="h-64 bg-slate-200 rounded-lg overflow-hidden border border-slate-300 relative animate-fade-in-up">
                 <iframe 
                    width="100%" 
                    height="100%" 
                    frameBorder="0" 
                    scrolling="no" 
                    marginHeight={0} 
                    marginWidth={0} 
                    src={mapUrl}
                    title={`${title} Map`}
                    className="absolute inset-0"
                 ></iframe>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-3 animate-fade-in-up max-h-64 overflow-y-auto pr-1 custom-scrollbar">
                
                {/* Write Review Button / Form */}
                {!isWriting ? (
                  <button 
                    onClick={() => setIsWriting(true)}
                    className="w-full py-2 border-2 border-dashed border-slate-200 rounded-lg text-slate-500 hover:text-blue-600 hover:border-blue-200 hover:bg-blue-50 transition-all text-sm font-medium flex items-center justify-center gap-2 mb-4"
                  >
                    <Plus size={16} /> Write a Review
                  </button>
                ) : (
                  <div className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm mb-4 animate-fade-in-up">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-semibold text-slate-700">Your Review</span>
                      <button onClick={() => setIsWriting(false)} className="text-slate-400 hover:text-red-500">
                        <X size={16} />
                      </button>
                    </div>
                    
                    {/* Star Rating Input */}
                    <div className="flex gap-1 mb-3">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button 
                          key={star} 
                          onClick={() => setNewReviewRating(star)}
                          className={`transition-transform hover:scale-110 ${star <= newReviewRating ? 'text-amber-400' : 'text-slate-200'}`}
                        >
                          <Star size={20} fill="currentColor" />
                        </button>
                      ))}
                    </div>

                    <textarea
                      value={newReviewText}
                      onChange={(e) => setNewReviewText(e.target.value)}
                      placeholder="Share your experience..."
                      className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-h-[80px] mb-3 resize-none"
                    />
                    
                    <button 
                      onClick={handleSubmitReview}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2"
                    >
                      <Send size={14} /> Post Review
                    </button>
                  </div>
                )}

                {/* Review List */}
                {allReviews.length > 0 ? (
                  allReviews.map((review, idx) => (
                    <div key={idx} className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`p-1 rounded-full ${review.author === 'You' ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 text-slate-500'}`}>
                            <User size={12} />
                          </div>
                          <span className="text-xs font-semibold text-slate-700">{review.author || "Google User"}</span>
                        </div>
                        {/* Display stars if rating exists (like for user reviews) */}
                        {review.rating && (
                          <div className="flex text-amber-400">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} size={10} fill={i < review.rating! ? "currentColor" : "none"} className={i >= review.rating! ? "text-slate-200" : ""} />
                            ))}
                          </div>
                        )}
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed">"{review.content}"</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-slate-400">
                    <MessageSquare size={32} className="mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No reviews yet. Be the first!</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
