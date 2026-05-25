import React from 'react';
import { X, Trash2, Plus, Minus, Receipt } from 'lucide-react';

const CartDrawer = ({ isOpen, onClose, cartItems, setCartItems }) => {
  if (!isOpen) return null;

  const updateQuantity = (index, delta) => {
    const newItems = [...cartItems];
    newItems[index].quantity += delta;
    if (newItems[index].quantity <= 0) {
      newItems.splice(index, 1);
    }
    setCartItems(newItems);
  };

  const removeItem = (index) => {
    const newItems = [...cartItems];
    newItems.splice(index, 1);
    setCartItems(newItems);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? 25 : 0;
  const discount = subtotal > 150 ? subtotal * 0.1 : 0; // 10% mock discount
  const total = subtotal + deliveryFee - discount;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 transition-opacity"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed sm:top-0 bottom-0 sm:right-0 h-[90vh] sm:h-full w-full sm:w-[400px] bg-white rounded-t-3xl sm:rounded-none shadow-[0_-10px_40px_rgba(0,0,0,0.1)] sm:shadow-2xl z-50 flex flex-col transform transition-transform duration-300 animate-[slideUp_0.3s_ease-out] sm:animate-[slideInRight_0.3s_ease-out]">
        
        {/* Handle for mobile */}
        <div className="w-full flex justify-center pt-3 pb-1 sm:hidden">
          <div className="w-12 h-1.5 bg-gray-300 rounded-full"></div>
        </div>

        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Receipt className="w-5 h-5" />
            </div>
            <h2 className="text-xl font-bold text-gray-900">Sepetim</h2>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Campaign Alert */}
        {cartItems.length > 0 && (
           <div className="bg-green-50 px-6 py-3 border-b border-green-100">
             <div className="flex items-center gap-2 text-green-700 text-sm font-semibold">
               <span className="bg-green-200 text-green-800 text-xs px-1.5 py-0.5 rounded">Kampanya</span>
               <span>1 sipariş daha ver, bedava yemeği kap!</span>
             </div>
           </div>
        )}

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-4">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                <Receipt className="w-10 h-10 text-gray-300" />
              </div>
              <p className="text-lg font-medium">Sepetin şu an boş</p>
              <p className="text-sm text-center px-8">Nefis yemekler veya acil ihtiyaçların için mağazaları keşfetmeye başla.</p>
            </div>
          ) : (
            cartItems.map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex gap-4">
                <img src={item.image} alt={item.name} className="w-20 h-20 rounded-xl object-cover border border-gray-100" />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-bold text-gray-900 leading-tight">{item.name}</h4>
                    <span className="text-xs text-gray-500">{item.storeName}</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="font-extrabold text-primary">{item.price * item.quantity} TL</span>
                    
                    <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1 border border-gray-100">
                      {item.quantity === 1 ? (
                        <button onClick={() => removeItem(index)} className="p-1 hover:bg-white rounded text-red-500 shadow-sm"><Trash2 className="w-4 h-4" /></button>
                      ) : (
                        <button onClick={() => updateQuantity(index, -1)} className="p-1 hover:bg-white rounded text-gray-600 shadow-sm"><Minus className="w-4 h-4" /></button>
                      )}
                      <span className="font-semibold text-sm w-4 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(index, 1)} className="p-1 hover:bg-white rounded text-gray-600 shadow-sm"><Plus className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer / Summary */}
        {cartItems.length > 0 && (
          <div className="border-t border-gray-100 bg-white p-6 shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] z-10">
            {/* Coupon */}
            <div className="flex gap-2 mb-6">
              <input type="text" placeholder="Kupon Kodu" className="flex-1 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all bg-gray-50" />
              <button className="bg-gray-900 text-white px-4 py-2 rounded-xl text-sm font-semibold hover:bg-gray-800 transition-colors">
                Uygula
              </button>
            </div>

            <div className="space-y-3 mb-6 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Ara Toplam</span>
                <span className="font-semibold">{subtotal} TL</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Gönderim Ücreti</span>
                <span className="font-semibold">{deliveryFee} TL</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600 font-medium">
                  <span>İndirim (10%)</span>
                  <span>-{discount.toFixed(0)} TL</span>
                </div>
              )}
              <div className="pt-3 border-t border-gray-100 flex justify-between items-center">
                <span className="text-base font-bold text-gray-900">Toplam</span>
                <span className="text-2xl font-extrabold text-primary">{total.toFixed(0)} TL</span>
              </div>
            </div>

            <button className="w-full bg-primary hover:bg-purple-800 text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex justify-between px-6 items-center">
              <span>Siparişi Onayla</span>
              <span className="bg-white/20 px-2 py-1 rounded text-sm">{total.toFixed(0)} TL</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartDrawer;
