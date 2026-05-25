import React from 'react';
import { Search, MapPin, ShoppingCart, User } from 'lucide-react';

const Navbar = ({ cartCount, onCartClick }) => {
  return (
    <nav className="sticky top-0 z-40 w-full bg-white shadow-sm border-b border-gray-100">
      <div className="fluid-container">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo & Location */}
          <div className="flex items-center gap-4 sm:gap-6 flex-1">
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl sm:text-2xl tracking-tight text-primary">
                hızlıkapı.
              </span>
            </div>
            
            <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm text-gray-700 sm:bg-gray-50 hover:bg-gray-100 px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg cursor-pointer transition-colors max-w-[200px] sm:max-w-none">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 truncate">
                <span className="font-semibold truncate">Ev</span>
                <span className="text-gray-500 truncate hidden sm:inline font-normal">Kadıköy, Moda...</span>
              </div>
            </div>
          </div>

          {/* Search - Desktop Only */}
          <div className="flex-1 max-w-xl hidden lg:block px-6">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                className="block w-full pl-10 pr-3 py-2.5 bg-gray-100 border-transparent rounded-lg leading-5 text-gray-900 placeholder-gray-500 focus:bg-white focus:border-primary focus:ring-1 focus:ring-primary transition-colors sm:text-sm"
                placeholder="Yemek, market veya mağaza arayın"
              />
            </div>
          </div>

          {/* Actions - Desktop Only */}
          <div className="hidden sm:flex items-center gap-4 flex-1 justify-end">
            <button className="flex items-center gap-2 text-gray-700 font-semibold hover:bg-gray-50 px-4 py-2 rounded-lg transition-colors">
              <User className="w-5 h-5" />
              <span>Giriş Yap</span>
            </button>
            <button 
              onClick={onCartClick}
              className="relative p-2 text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors flex items-center gap-2 px-4"
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="font-semibold">Sepet</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 text-xs font-bold text-gray-900 bg-secondary rounded-full border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
