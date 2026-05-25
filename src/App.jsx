import React, { useState } from 'react';
import { Utensils, Store } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import CategoryBar from './components/CategoryBar';
import StoreGrid from './components/StoreGrid';
import StoreModal from './components/StoreModal';
import CartDrawer from './components/CartDrawer';
import SpinWheel from './components/SpinWheel';
import BottomNav from './components/BottomNav';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedStore, setSelectedStore] = useState(null);
  const [appType, setAppType] = useState('restoran'); // 'restoran' or 'carsi'
  const [activeTab, setActiveTab] = useState('home');

  const handleAddToCart = (item) => {
    setCartItems(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Navbar cartCount={totalCartItems} onCartClick={() => setIsCartOpen(true)} />
      
      {/* App Type Toggle */}
      <div className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-16 z-30 py-3 sm:py-4">
        <div className="fluid-container flex gap-2 sm:gap-4 px-2 sm:px-6">
          <button 
            onClick={() => setAppType('restoran')}
            className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-3.5 rounded-xl text-xs sm:text-base font-bold transition-all ${
              appType === 'restoran' 
                ? 'bg-gray-900 text-white shadow-md' 
                : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-900 hover:text-gray-900'
            }`}
          >
            <Utensils className="w-4 h-4 sm:w-5 sm:h-5" />
            Restoranlar
          </button>
          <button 
            onClick={() => setAppType('carsi')}
            className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 py-2 sm:py-3.5 rounded-xl text-xs sm:text-base font-bold transition-all ${
              appType === 'carsi' 
                ? 'bg-gray-900 text-white shadow-md' 
                : 'bg-white text-gray-600 border border-gray-200 hover:border-gray-900 hover:text-gray-900'
            }`}
          >
            <Store className="w-4 h-4 sm:w-5 sm:h-5" />
            Çarşı & Market
          </button>
        </div>
      </div>

      <main>
        <HeroBanner />
        <CategoryBar appType={appType} />
        <StoreGrid appType={appType} onStoreClick={(store) => {
          if(store.isOpen) setSelectedStore(store);
        }} />
      </main>

      <StoreModal 
        store={selectedStore} 
        onClose={() => setSelectedStore(null)} 
        onAddToCart={handleAddToCart}
      />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        setCartItems={setCartItems}
      />

      <SpinWheel />

      <BottomNav 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        cartCount={totalCartItems}
        onCartClick={() => setIsCartOpen(true)}
      />
    </div>
  );
}

export default App;
