import React from 'react';
import { Home, Search, ShoppingCart, User } from 'lucide-react';

const BottomNav = ({ activeTab, onTabChange, cartCount, onCartClick }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40 sm:hidden pb-safe">
      <div className="flex justify-around items-center h-16">
        <button 
          onClick={() => onTabChange('home')}
          className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${activeTab === 'home' ? 'text-primary' : 'text-gray-500'}`}
        >
          <Home className={`w-6 h-6 ${activeTab === 'home' ? 'fill-current' : ''}`} />
          <span className="text-[10px] font-medium">Ana Sayfa</span>
        </button>
        
        <button 
          onClick={() => onTabChange('search')}
          className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${activeTab === 'search' ? 'text-primary' : 'text-gray-500'}`}
        >
          <Search className="w-6 h-6" />
          <span className="text-[10px] font-medium">Arama</span>
        </button>
        
        <button 
          onClick={onCartClick}
          className="flex flex-col items-center justify-center w-full h-full space-y-1 text-gray-500 relative"
        >
          <div className="relative">
            <ShoppingCart className="w-6 h-6" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2 inline-flex items-center justify-center min-w-[18px] h-4 px-1 text-[10px] font-bold text-white bg-primary rounded-full border border-white">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-medium">Sepet</span>
        </button>
        
        <button 
          onClick={() => onTabChange('profile')}
          className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${activeTab === 'profile' ? 'text-primary' : 'text-gray-500'}`}
        >
          <User className="w-6 h-6" />
          <span className="text-[10px] font-medium">Profil</span>
        </button>
      </div>
    </div>
  );
};

export default BottomNav;
