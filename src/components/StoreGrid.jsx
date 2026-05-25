import React from 'react';
import StoreCard from './StoreCard';
import { stores } from '../data';

const StoreGrid = ({ appType, onStoreClick }) => {
  const filteredStores = stores.filter(store => store.type === appType);

  return (
    <div className="fluid-container py-8">
      <h2 className="text-xl font-bold text-gray-900 mb-6">
        {appType === 'restoran' ? 'Tüm Restoranlar' : 'Çarşı & Market'}
      </h2>
      
      {filteredStores.length === 0 ? (
        <div className="text-center py-12 text-gray-500 bg-white rounded-xl border border-gray-100">
          Bu kategoride henüz mağaza bulunmuyor.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
          {filteredStores.map(store => (
            <StoreCard key={store.id} store={store} onClick={onStoreClick} />
          ))}
        </div>
      )}
    </div>
  );
};

export default StoreGrid;
