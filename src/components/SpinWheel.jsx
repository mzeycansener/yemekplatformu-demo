import React, { useState } from 'react';
import { X, Gift, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

const segments = [
  { label: "%10 İndirim", color: "#E11D48" },
  { label: "Bedava İçecek", color: "#111827" },
  { label: "15 TL Kupon", color: "#E5E7EB" },
  { label: "Pas", color: "#9CA3AF" },
  { label: "%5 İndirim", color: "#10B981" },
  { label: "Sürpriz", color: "#F59E0B" },
  { label: "20 TL Kupon", color: "#EC4899" },
  { label: "Pas", color: "#64748B" }
];

const SpinWheel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [prize, setPrize] = useState(null);

  const spin = () => {
    if (isSpinning) return;
    
    setPrize(null);
    setIsSpinning(true);

    const spinRotations = 5; 
    const randomSegment = Math.floor(Math.random() * segments.length);
    const segmentDegree = 360 / segments.length;
    
    const endRotation = rotation + (360 * spinRotations) + (randomSegment * segmentDegree) + (segmentDegree / 2);

    setRotation(endRotation);

    setTimeout(() => {
      setIsSpinning(false);
      const wonSegment = segments[(segments.length - randomSegment) % segments.length];
      setPrize(wonSegment.label);

      if (wonSegment.label !== "Pas") {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#E11D48', '#111827']
        });
      }
    }, 4000);
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-40 bg-white text-primary rounded-full p-3 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow flex items-center justify-center"
        aria-label="Şansını Dene"
      >
        <Gift className="w-6 h-6" />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => !isSpinning && setIsOpen(false)} />
          
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full relative z-10 shadow-xl flex flex-col items-center animate-[scaleIn_0.2s_ease-out]">
            <button 
              onClick={() => !isSpinning && setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-1 flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5 text-secondary" />
                Günün Fırsatı
              </h2>
              <p className="text-sm text-gray-500">Çarkı çevir, sürpriz indirimler kazan.</p>
            </div>

            <div className="relative w-64 h-64 mb-6">
              {/* Pointer */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-4 h-4 bg-gray-900 rotate-45 rounded-sm"></div>

              {/* Wheel */}
              <div 
                className="w-full h-full rounded-full border border-gray-100 shadow-inner relative overflow-hidden transition-transform ease-[cubic-bezier(0.2,0.8,0.2,1)]"
                style={{ 
                  transform: `rotate(${rotation}deg)`,
                  transitionDuration: isSpinning ? '4s' : '0s',
                }}
              >
                {segments.map((seg, i) => {
                  const deg = (360 / segments.length) * i;
                  return (
                    <div 
                      key={i}
                      className="absolute top-0 left-1/2 w-1/2 h-[50%] origin-bottom-left"
                      style={{
                        backgroundColor: seg.color,
                        transform: `rotate(${deg}deg) skewY(${90 - (360 / segments.length)}deg)`,
                      }}
                    />
                  );
                })}
              </div>

              {/* Wheel Labels */}
              <div 
                className="absolute inset-0 rounded-full transition-transform ease-[cubic-bezier(0.2,0.8,0.2,1)] pointer-events-none"
                style={{ 
                  transform: `rotate(${rotation}deg)`,
                  transitionDuration: isSpinning ? '4s' : '0s',
                }}
              >
                {segments.map((seg, i) => {
                  const deg = (360 / segments.length) * i + (360 / segments.length / 2);
                  const isLight = seg.color === "#FFD300" || seg.color === "#E5E7EB";
                  return (
                    <div 
                      key={i}
                      className="absolute inset-0 flex items-start justify-center"
                      style={{ transform: `rotate(${deg}deg)` }}
                    >
                      <span className={`pt-6 font-bold text-[10px] uppercase tracking-wider block transform -rotate-90 origin-bottom ${isLight ? 'text-gray-900' : 'text-white'}`}>
                        {seg.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Center Dot */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-md border border-gray-100 flex items-center justify-center z-10" />
            </div>

            {prize && !isSpinning ? (
              <div className="text-center animate-[fadeIn_0.5s_ease-out] w-full">
                <div className="text-sm font-medium text-gray-500 mb-1">Kazancın</div>
                <div className="text-2xl font-bold text-gray-900 mb-4">{prize}</div>
                {prize !== "Pas" ? (
                  <button className="w-full bg-primary hover:bg-purple-800 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors">
                    Kuponu Uygula
                  </button>
                ) : (
                  <button onClick={() => setIsOpen(false)} className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2.5 px-4 rounded-lg transition-colors">
                    Kapat
                  </button>
                )}
              </div>
            ) : (
              <button 
                onClick={spin}
                disabled={isSpinning}
                className={`w-full font-semibold py-2.5 px-4 rounded-lg transition-colors ${
                  isSpinning 
                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                    : 'bg-primary hover:bg-purple-800 text-white'
                }`}
              >
                {isSpinning ? 'Dönüyor...' : 'Çevir'}
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default SpinWheel;
