import { useState, useEffect } from 'react';
import { SliderItem } from '../types';

interface SliderProps {
  slides: SliderItem[];
}

export function Slider({ slides }: SliderProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const activeSlides = slides.filter(s => s.isActive);

  useEffect(() => {
    if (activeSlides.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeSlides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeSlides.length]);

  if (activeSlides.length === 0) return null;

  return (
    <div className="relative w-full h-[220px] sm:h-[320px] md:h-[420px] lg:h-[480px] overflow-hidden bg-[#0a1128]">
      {activeSlides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {activeSlides.length > 1 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 flex gap-2">
          {activeSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`rounded-full transition-all duration-500 ${
                index === currentSlide
                  ? 'bg-amber-400 w-7 h-2.5 shadow-lg shadow-amber-400/50'
                  : 'bg-white/50 w-2.5 h-2.5 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
