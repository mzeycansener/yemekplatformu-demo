import React, { useState } from 'react';
import { X, Star, Clock, Plus } from 'lucide-react';
import { menuItems } from '../data';

const tabs = ["Popüler", "Ana Yemek", "İçecekler", "Tatlılar"];

const StoreModal = ({ store, onClose, onAddToCart }) => {
  const [activeTab, setActiveTab] = useState("Popüler");

  if (!store) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-t-3xl sm:rounded-2xl w-full max-w-4xl max-h-[95vh] sm:max-h-[90vh] h-[95vh] sm:h-auto flex flex-col shadow-xl relative animate-[slideInRight_0.2s_ease-out] sm:animate-[scaleIn_0.2s_ease-out]">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
        >
          <X className="w-5 h-5 text-gray-800" />
        </button>

        {/* Header Image & Info */}
        <div className="relative h-40 sm:h-48 shrink-0 rounded-t-3xl sm:rounded-t-2xl overflow-hidden bg-gray-100">
          <img src={store.image} alt={store.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
          <div className="absolute bottom-4 left-4 sm:left-6 right-4 sm:right-6">
            <h2 className="text-xl sm:text-2xl font-bold text-white mb-1">{store.name}</h2>
            <div className="flex flex-wrap gap-2 sm:gap-4 text-white/90 text-xs sm:text-sm font-medium">
              <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-secondary text-secondary"/> {store.rating}</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4"/> {store.time}</span>
              <span>Min. {store.minOrder}</span>
            </div>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          
          {/* Promotion Banner */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">
                KAMPANYA
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm">5 Al 1 Bedava</h4>
                <p className="text-gray-500 text-xs">Bu restorandan 5 sipariş ver, 1 öğün hediye kazan.</p>
              </div>
            </div>
            <div className="hidden sm:flex gap-1">
              {[1,2,3,4,5].map(i => (
                <div key={i} className={`w-6 h-1.5 rounded-full ${i <= 2 ? 'bg-primary' : 'bg-gray-200'}`}></div>
              ))}
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide mb-6 border-b border-gray-100">
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ${
                  activeTab === tab 
                    ? 'bg-primary text-white' 
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Menu Items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {menuItems.filter(item => item.category === activeTab || activeTab === 'Popüler').map(item => (
              <div key={item.id} className="flex gap-4 p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors bg-white">
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm mb-1">{item.name}</h4>
                    <span className="text-primary font-bold text-sm">{item.price} TL</span>
                  </div>
                  <button 
                    onClick={() => onAddToCart({ ...item, storeId: store.id, storeName: store.name })}
                    className="self-start flex items-center gap-1 mt-3 text-xs font-semibold bg-gray-50 text-gray-700 px-3 py-1.5 rounded-md hover:bg-gray-100 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Ekle
                  </button>
                </div>
                <img src={item.image} alt={item.name} className="w-24 h-24 rounded-lg object-cover" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StoreModal;
