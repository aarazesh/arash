
import React, { useState, useRef, useEffect } from 'react';

const MEDIA_SEQUENCE = [
  { 
    id: 1,
    localSrc: '/banner1.mp4',
    fallbackSrc: 'https://cdn.pixabay.com/video/2023/10/15/185098-874635773_tiny.mp4', 
  }, 
  { 
    id: 2,
    localSrc: '/banner2.mp4',
    fallbackSrc: 'https://cdn.pixabay.com/video/2023/09/24/182082-867852095_tiny.mp4', 
  },
  { 
    id: 3,
    localSrc: '/banner3.mp4',
    fallbackSrc: 'https://cdn.pixabay.com/video/2021/04/26/72299-541879088_tiny.mp4', 
  }
];

const HeroBanner: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [sourceType, setSourceType] = useState<'local' | 'fallback'>('local');
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    setSourceType('local');
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % MEDIA_SEQUENCE.length);
  };

  const currentMedia = MEDIA_SEQUENCE[currentIndex];
  const currentSrc = sourceType === 'local' ? currentMedia.localSrc : currentMedia.fallbackSrc;

  const handleError = () => {
    if (sourceType === 'local') {
      setSourceType('fallback');
    } else {
      // Simple fallback if everything fails
      setTimeout(handleNext, 2000); 
    }
  };

  return (
    <div className="px-4 mt-2">
      <div className="relative w-full h-52 rounded-2xl overflow-hidden shadow-lg bg-[#121212] border border-white/10 transform-gpu">
        <div className="absolute inset-0 w-full h-full bg-black">
           <video
              ref={videoRef}
              key={`${currentIndex}-${sourceType}`}
              className="w-full h-full object-cover opacity-90"
              autoPlay
              muted
              playsInline
              preload="metadata"
              onEnded={handleNext}
              onError={handleError}
           >
              <source src={currentSrc} type="video/mp4" />
           </video>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>

        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-30">
           {MEDIA_SEQUENCE.map((_, idx) => (
             <div 
              key={idx} 
              className={`h-1 rounded-full transition-all duration-500 ${idx === currentIndex ? 'w-8 bg-red-500' : 'w-1.5 bg-white/30'}`}
             ></div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
