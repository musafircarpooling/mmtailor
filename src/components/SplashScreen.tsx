import { useState, useEffect } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

const SplashScreen = ({ onComplete }: SplashScreenProps) => {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 100),
      setTimeout(() => setPhase(2), 800),
      setTimeout(() => setPhase(3), 1600),
      setTimeout(() => setPhase(4), 2400),
      setTimeout(() => setPhase(5), 3200),
      setTimeout(() => onComplete(), 4200),
    ];
    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center transition-opacity duration-700 ${
        phase >= 5 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: 'linear-gradient(135deg, #0a1128 0%, #1a2a5e 40%, #0a1128 70%, #1a2a5e 100%)',
      }}
    >
      {/* Animated Background Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${Math.random() * 4 + 1}px`,
              height: `${Math.random() * 4 + 1}px`,
              background: `rgba(245, 185, 66, ${Math.random() * 0.4 + 0.1})`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `floatParticle ${Math.random() * 4 + 3}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* Golden Corner Ornaments */}
      <div
        className={`absolute top-8 left-8 transition-all duration-1000 ${
          phase >= 2 ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 -translate-x-4 -translate-y-4'
        }`}
      >
        <div className="w-16 h-16 border-t-2 border-l-2 border-amber-400/50 rounded-tl-lg" />
      </div>
      <div
        className={`absolute top-8 right-8 transition-all duration-1000 ${
          phase >= 2 ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 translate-x-4 -translate-y-4'
        }`}
      >
        <div className="w-16 h-16 border-t-2 border-r-2 border-amber-400/50 rounded-tr-lg" />
      </div>
      <div
        className={`absolute bottom-8 left-8 transition-all duration-1000 ${
          phase >= 2 ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 -translate-x-4 translate-y-4'
        }`}
      >
        <div className="w-16 h-16 border-b-2 border-l-2 border-amber-400/50 rounded-bl-lg" />
      </div>
      <div
        className={`absolute bottom-8 right-8 transition-all duration-1000 ${
          phase >= 2 ? 'opacity-100 translate-x-0 translate-y-0' : 'opacity-0 translate-x-4 translate-y-4'
        }`}
      >
        <div className="w-16 h-16 border-b-2 border-r-2 border-amber-400/50 rounded-br-lg" />
      </div>

      {/* Center Content */}
      <div className="relative flex flex-col items-center">
        {/* Outer Rotating Ring */}
        <div
          className={`absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full transition-all duration-1000 ${
            phase >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`}
          style={{
            border: '1px solid rgba(245, 185, 66, 0.15)',
            animation: phase >= 1 ? 'spinSlow 8s linear infinite' : 'none',
          }}
        >
          {[0, 90, 180, 270].map((deg) => (
            <div
              key={deg}
              className="absolute w-2 h-2 bg-amber-400 rounded-full"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${deg}deg) translateY(-${window.innerWidth < 640 ? 112 : 128}px) translate(-50%, -50%)`,
              }}
            />
          ))}
        </div>

        {/* Inner Rotating Ring */}
        <div
          className={`absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full transition-all duration-1000 delay-200 ${
            phase >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-50'
          }`}
          style={{
            border: '1px solid rgba(245, 185, 66, 0.1)',
            animation: phase >= 1 ? 'spinReverse 6s linear infinite' : 'none',
          }}
        >
          {[45, 135, 225, 315].map((deg) => (
            <div
              key={deg}
              className="absolute w-1.5 h-1.5 bg-amber-300 rounded-full"
              style={{
                top: '50%',
                left: '50%',
                transform: `rotate(${deg}deg) translateY(-${window.innerWidth < 640 ? 88 : 104}px) translate(-50%, -50%)`,
              }}
            />
          ))}
        </div>

        {/* Glowing Backdrop */}
        <div
          className={`absolute w-40 h-40 sm:w-48 sm:h-48 rounded-full transition-all duration-1000 ${
            phase >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
          style={{
            background: 'radial-gradient(circle, rgba(245, 185, 66, 0.12) 0%, transparent 70%)',
            animation: phase >= 1 ? 'pulseGlow 3s ease-in-out infinite' : 'none',
          }}
        />

        {/* Logo Container */}
        <div
          className={`relative z-10 transition-all duration-1000 ease-out ${
            phase >= 1 ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
          }`}
          style={{
            animation: phase >= 1 ? 'logoFloat 4s ease-in-out infinite' : 'none',
          }}
        >
          {/* Logo Glow Ring */}
          <div
            className={`absolute -inset-3 rounded-full transition-all duration-1000 ${
              phase >= 2 ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              background: 'conic-gradient(from 0deg, transparent, rgba(245, 185, 66, 0.3), transparent, rgba(245, 185, 66, 0.3), transparent)',
              animation: phase >= 2 ? 'spinSlow 4s linear infinite' : 'none',
              filter: 'blur(4px)',
            }}
          />

          {/* Logo Image */}
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-2 border-amber-400/60 shadow-2xl">
            <div
              className="absolute inset-0"
              style={{
                boxShadow: 'inset 0 0 30px rgba(245, 185, 66, 0.15), 0 0 60px rgba(245, 185, 66, 0.2)',
              }}
            />
            <img
              src="https://lh3.googleusercontent.com/d/1i60q8Dp0fcMV6S1ECth2MO4Kxc2POQIl"
              alt="MM Tailor & Cloth"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Shop Name */}
        <div
          className={`mt-8 sm:mt-10 text-center transition-all duration-1000 ${
            phase >= 3 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <h1
            className="text-3xl sm:text-4xl font-bold tracking-wider"
            style={{
              fontFamily: 'Georgia, serif',
              background: 'linear-gradient(135deg, #f5b942 0%, #e8d5a3 30%, #f5b942 50%, #e8d5a3 70%, #f5b942 100%)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'shimmerText 3s linear infinite',
            }}
          >
            MM Tailor & Cloth
          </h1>

          {/* Golden Divider */}
          <div className="flex items-center justify-center mt-3 gap-2">
            <div
              className={`h-px bg-gradient-to-r from-transparent to-amber-400/60 transition-all duration-1000 ${
                phase >= 3 ? 'w-12 sm:w-16' : 'w-0'
              }`}
            />
            <div
              className={`w-1.5 h-1.5 bg-amber-400 rounded-full transition-all duration-500 ${
                phase >= 3 ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
              }`}
            />
            <div
              className={`h-px bg-gradient-to-l from-transparent to-amber-400/60 transition-all duration-1000 ${
                phase >= 3 ? 'w-12 sm:w-16' : 'w-0'
              }`}
            />
          </div>
        </div>

        {/* Tagline */}
        <div
          className={`mt-3 transition-all duration-1000 ${
            phase >= 4 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          <p
            className="text-amber-200/60 text-xs sm:text-sm tracking-[0.3em] uppercase"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Premium Stitching & Fabric
          </p>
        </div>

        {/* Loading Bar */}
        <div
          className={`mt-10 sm:mt-12 transition-all duration-700 ${
            phase >= 3 ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="w-40 sm:w-48 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all ease-out"
              style={{
                width: phase >= 4 ? '100%' : phase >= 3 ? '60%' : '0%',
                transitionDuration: phase >= 4 ? '1200ms' : '800ms',
                background: 'linear-gradient(90deg, transparent, #f5b942, #e8d5a3, #f5b942, transparent)',
              }}
            />
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style>{`
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinReverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes pulseGlow {
          0%, 100% { transform: scale(1); opacity: 0.6; }
          50% { transform: scale(1.15); opacity: 1; }
        }
        @keyframes logoFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes shimmerText {
          0% { background-position: 0% center; }
          100% { background-position: 200% center; }
        }
        @keyframes floatParticle {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.3; }
          25% { transform: translateY(-20px) translateX(10px); opacity: 0.7; }
          50% { transform: translateY(-10px) translateX(-5px); opacity: 0.5; }
          75% { transform: translateY(-30px) translateX(15px); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};

export default SplashScreen;
