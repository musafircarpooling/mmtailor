import { ShoppingBag, Menu } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartClick: () => void;
  onMenuClick: () => void;
}

export function Header({ cartCount, onCartClick, onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 shadow-2xl border-b border-amber-500/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-[72px]">
          {/* Left: Menu */}
          <button
            onClick={onMenuClick}
            className="p-2 hover:bg-white/10 rounded-lg transition-all duration-300"
          >
            <Menu className="w-6 h-6 text-amber-400" />
          </button>

          {/* Center: Logo + Full Name */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/30 shimmer">
              <span className="text-navy-900 font-black text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>MM</span>
            </div>
            <div>
              <h1
                className="text-xl font-bold leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                <span className="text-gold">MM Tailor & Cloth</span>
              </h1>
              <p className="text-[10px] text-amber-300/70 tracking-[0.2em] uppercase">Premium Pakistani Couture</p>
            </div>
          </div>

          {/* Right: Bag Icon Only */}
          <button
            onClick={onCartClick}
            className="relative p-2 hover:bg-white/10 rounded-full transition-all duration-300"
          >
            <ShoppingBag className="w-6 h-6 text-amber-400" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex items-center justify-center w-5 h-5 text-[10px] font-bold text-navy-900 bg-amber-400 rounded-full animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
