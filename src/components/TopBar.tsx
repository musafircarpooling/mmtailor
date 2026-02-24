import { SlidersHorizontal, Grid3x3, List, Sparkles, Shirt, Scissors, Gem, Layers, Snowflake, Package } from 'lucide-react';

interface TopBarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  onFilterClick: () => void;
  onViewChange: (view: 'grid' | 'list') => void;
  currentView: 'grid' | 'list';
  totalProducts: number;
}

const categories = [
  { id: 'all', label: 'All', icon: Sparkles },
  { id: 'wash-wear', label: 'Wash & Wear', icon: Shirt },
  { id: 'cotton', label: 'Cotton', icon: Layers },
  { id: 'lawn', label: 'Lawn', icon: Scissors },
  { id: 'embroidered', label: 'Embroidered', icon: Gem },
  { id: 'khaddar', label: 'Khaddar', icon: Snowflake },
  { id: 'unstitched', label: 'Unstitched', icon: Package },
  { id: 'kurta', label: 'Kurta', icon: Shirt },
];

export default function TopBar({
  selectedCategory,
  onCategoryChange,
  onFilterClick,
  onViewChange,
  currentView,
  totalProducts,
}: TopBarProps) {
  return (
    <div className="sticky top-[72px] z-40 bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 shadow-2xl border-b border-amber-500/20">
      {/* Categories Row */}
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between py-3">
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-luxury flex-1 pr-4">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => onCategoryChange(category.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full whitespace-nowrap transition-all duration-300 font-medium text-xs ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-navy-900 shadow-lg shadow-amber-500/30 scale-105'
                      : 'text-amber-100 hover:bg-white/10 border border-amber-500/20'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{category.label}</span>
                </button>
              );
            })}
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2 ml-2 flex-shrink-0">
            <span className="text-amber-200/70 text-xs hidden md:block font-medium">
              {totalProducts} items
            </span>
            <div className="flex items-center bg-white/10 rounded-lg p-0.5">
              <button
                onClick={() => onViewChange('grid')}
                className={`p-1.5 rounded transition-all ${
                  currentView === 'grid'
                    ? 'bg-amber-500 text-navy-900'
                    : 'text-amber-200 hover:bg-white/10'
                }`}
              >
                <Grid3x3 className="w-4 h-4" />
              </button>
              <button
                onClick={() => onViewChange('list')}
                className={`p-1.5 rounded transition-all ${
                  currentView === 'list'
                    ? 'bg-amber-500 text-navy-900'
                    : 'text-amber-200 hover:bg-white/10'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={onFilterClick}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 rounded-lg transition-colors border border-amber-500/30"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="text-xs font-semibold hidden sm:block">Filters</span>
            </button>
          </div>
        </div>
      </div>

      {/* Trust Bar */}
      <div className="bg-gradient-to-r from-amber-600/10 via-amber-500/5 to-amber-600/10 border-t border-amber-500/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-6 py-2 text-[11px] text-amber-200/80 overflow-x-auto">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></span>
              50,000+ Happy Customers
            </span>
            <span className="hidden sm:flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse"></span>
              Free Delivery Rs. 5,000+
            </span>
            <span className="hidden md:flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></span>
              100% Premium Quality
            </span>
            <span className="hidden lg:flex items-center gap-1.5 whitespace-nowrap">
              <span className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse"></span>
              Custom Stitching Available
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
