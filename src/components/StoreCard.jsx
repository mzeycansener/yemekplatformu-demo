import React from 'react';
import { Star, Clock } from 'lucide-react';

const StoreCard = ({ store, onClick }) => {
  return (
    <div 
      onClick={() => onClick(store)}
      className={`bg-white rounded-xl overflow-hidden cursor-pointer transition-all hover:shadow-md border border-gray-100 ${!store.isOpen ? 'opacity-60' : ''}`}
    >
      <div className="relative h-40 overflow-hidden">
        <img 
          src={store.image} 
          alt={store.name} 
          className="w-full h-full object-cover"
        />
        {!store.isOpen && (
          <div className="absolute inset-0 bg-gray-100/50 flex items-center justify-center backdrop-blur-[2px]">
            <span className="bg-gray-900 text-white px-3 py-1 rounded text-sm font-semibold">Kapalı</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-base font-bold text-gray-900 truncate pr-2">{store.name}</h3>
          <div className="flex items-center gap-1 bg-gray-100 px-1.5 py-0.5 rounded text-sm font-bold text-gray-800">
            <Star className="w-3.5 h-3.5 fill-current text-primary" />
            <span>{store.rating}</span>
          </div>
        </div>
        
        <div className="text-sm text-gray-500 mb-3 truncate">
          {store.category} • Min. {store.minOrder}
        </div>

        <div className="flex items-center gap-4 text-sm font-medium text-gray-600">
          <div className="flex items-center gap-1.5 bg-gray-50 px-2 py-1 rounded">
            <Clock className="w-4 h-4 text-gray-400" />
            <span>{store.time}</span>
          </div>
          {store.isOpen && (
             <div className="text-xs font-semibold text-primary bg-primary/10 px-2 py-1 rounded">
               Kampanya
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StoreCard;
