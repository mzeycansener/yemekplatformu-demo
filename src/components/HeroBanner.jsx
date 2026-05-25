import React from 'react';
import { ArrowRight } from 'lucide-react';

const HeroBanner = () => {
  return (
    <div className="fluid-container py-4 sm:py-8">
      <div className="bg-primary rounded-2xl overflow-hidden min-h-[200px] sm:min-h-[300px] flex items-center relative">
        <div className="relative z-20 p-6 sm:p-8 md:p-12 w-full md:w-1/2 flex flex-col justify-end min-h-[250px] sm:min-h-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent sm:bg-none">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-2 sm:mb-4 tracking-tight drop-shadow-md sm:drop-shadow-none">
            Dakikalar içinde <span className="underline decoration-secondary decoration-4 underline-offset-4">kapında.</span>
          </h1>
          <p className="text-sm sm:text-lg text-white/90 mb-4 sm:mb-8 max-w-md font-medium leading-relaxed drop-shadow-md sm:drop-shadow-none">
            Binlerce restoran, market ve mağaza parmaklarının ucunda. Şimdi sipariş ver, anında gelsin.
          </p>
          
          <button className="bg-white text-primary px-5 sm:px-6 py-3 sm:py-3.5 rounded-lg font-bold hover:bg-gray-100 transition-colors flex items-center gap-2 text-sm sm:text-base w-full sm:w-auto justify-center shadow-lg sm:shadow-none mt-auto sm:mt-0">
            Hemen Keşfet
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Clean right side image */}
        <div className="absolute inset-0 sm:inset-y-0 sm:left-1/2 sm:w-1/2 z-10">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80" 
            alt="Food Delivery" 
            className="w-full h-full object-cover sm:rounded-l-full sm:transform sm:translate-x-12 sm:scale-110"
          />
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
