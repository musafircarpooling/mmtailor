import { X, SlidersHorizontal } from 'lucide-react';

interface FilterProps {
  isOpen: boolean;
  onClose: () => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  priceRange: number[];
  onPriceRangeChange: (range: number[]) => void;
  selectedSizes: string[];
  onSizesChange: (sizes: string[]) => void;
  onReset: () => void;
}

export function Filter({
  isOpen,
  onClose,
  sortBy,
  onSortChange,
  priceRange,
  onPriceRangeChange,
  selectedSizes,
  onSizesChange,
  onReset,
}: FilterProps) {
  const sizes = ['S', 'M', 'L', 'XL', 'XXL', 'Custom'];

  const handleSizeToggle = (size: string) => {
    if (selectedSizes.includes(size)) {
      onSizesChange(selectedSizes.filter((s) => s !== size));
    } else {
      onSizesChange([...selectedSizes, size]);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
        onClick={onClose}
      />
      <div className="fixed right-0 top-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-navy-900 to-navy-800 text-white p-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="w-6 h-6 text-amber-400" />
            <div>
              <h2 className="text-xl font-bold text-amber-400">Filters</h2>
              <p className="text-amber-200 text-xs">Refine your search</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Sort By */}
          <div>
            <label className="block text-sm font-bold text-navy-900 mb-3 uppercase tracking-wider">
              Sort By
            </label>
            <div className="space-y-2">
              {[
                { value: 'popular', label: 'Most Popular' },
                { value: 'newest', label: 'Newest First' },
                { value: 'priceLow', label: 'Price: Low to High' },
                { value: 'priceHigh', label: 'Price: High to Low' },
              ].map((option) => (
                <label
                  key={option.value}
                  className={`flex items-center p-3 rounded-xl cursor-pointer transition-all border-2 ${
                    sortBy === option.value
                      ? 'bg-amber-50 border-amber-500 text-amber-700'
                      : 'border-gray-200 hover:border-amber-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="sort"
                    value={option.value}
                    checked={sortBy === option.value}
                    onChange={(e) => onSortChange(e.target.value)}
                    className="w-4 h-4 accent-amber-500"
                  />
                  <span className="ml-3 font-medium text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-bold text-navy-900 mb-3 uppercase tracking-wider">
              Price Range
            </label>
            <div className="px-2">
              <input
                type="range"
                min="0"
                max="100000"
                step="1000"
                value={priceRange[1]}
                onChange={(e) =>
                  onPriceRangeChange([priceRange[0], Number(e.target.value)])
                }
                className="w-full accent-amber-500 h-2"
              />
              <div className="flex justify-between mt-3">
                <span className="bg-navy-900 text-amber-400 px-3 py-1 rounded-lg text-sm font-bold">
                  Rs. {priceRange[0].toLocaleString()}
                </span>
                <span className="bg-navy-900 text-amber-400 px-3 py-1 rounded-lg text-sm font-bold">
                  Rs. {priceRange[1].toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Size Filter */}
          <div>
            <label className="block text-sm font-bold text-navy-900 mb-3 uppercase tracking-wider">
              Size
            </label>
            <div className="grid grid-cols-3 gap-3">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => handleSizeToggle(size)}
                  className={`py-3 px-4 rounded-xl font-bold text-sm transition-all border-2 ${
                    selectedSizes.includes(size)
                      ? 'bg-amber-500 border-amber-600 text-white shadow-lg shadow-amber-200'
                      : 'bg-white border-gray-200 text-gray-700 hover:border-amber-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onReset}
              className="flex-1 py-3 border-2 border-gray-300 text-gray-700 rounded-xl font-bold hover:bg-gray-50 transition-all"
            >
              Reset All
            </button>
            <button
              onClick={onClose}
              className="flex-1 py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white rounded-xl font-bold hover:from-amber-600 hover:to-amber-700 transition-all shadow-lg"
            >
              Apply Filters
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
