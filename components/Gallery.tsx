import React from 'react';
import { GeneratedNFT } from '../types';
import { Trash2, Eye, Calendar, ImageOff } from 'lucide-react';

interface GalleryProps {
  items: GeneratedNFT[];
  onView: (item: GeneratedNFT) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
}

export const Gallery: React.FC<GalleryProps> = ({ items, onView, onDelete, onBack }) => {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-4 animate-fadeIn">
        <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center">
          <ImageOff className="w-10 h-10 text-gray-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-300">Gallery is Empty</h3>
        <p className="text-gray-500 max-w-md">You haven't saved any NFTs yet. Generate some amazing artwork and save it to your personal collection.</p>
        <button 
          onClick={onBack}
          className="mt-6 px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-bold hover:scale-105 transition-transform shadow-lg shadow-purple-900/20"
        >
          Create Your First NFT
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">My Gallery</h2>
          <p className="text-gray-400">Your personal collection of {items.length} generated NFTs</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <div key={item.id} className="glass-panel rounded-xl overflow-hidden border border-white/10 group hover:border-purple-500/50 transition-all hover:-translate-y-1">
            <div className="relative aspect-square bg-black/50 overflow-hidden">
              {item.imageUrl ? (
                <img 
                  src={item.imageUrl} 
                  alt={item.concept.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-600">
                  <ImageOff className="w-8 h-8" />
                </div>
              )}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-sm">
                <button 
                  onClick={() => onView(item)}
                  className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform shadow-lg"
                  title="View Details"
                >
                  <Eye className="w-5 h-5" />
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    if(window.confirm('Are you sure you want to delete this NFT from your gallery?')) onDelete(item.id);
                  }}
                  className="p-3 bg-red-500 text-white rounded-full hover:scale-110 transition-transform shadow-lg"
                  title="Delete"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-bold text-white truncate text-lg">{item.concept.title}</h3>
              <div className="flex items-center justify-between mt-3 text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(item.timestamp).toLocaleDateString()}
                </span>
                <span className="px-2 py-1 bg-white/10 rounded-md border border-white/5 truncate max-w-[100px]">
                  {item.concept.style}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};