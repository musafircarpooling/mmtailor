import { Search, X } from 'lucide-react';
import { useState } from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export default function SearchBar({ onSearch }: SearchBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  const handleSearch = (value: string) => {
    setQuery(value);
    onSearch(value);
  };

  const clearSearch = () => {
    setQuery('');
    onSearch('');
    setIsOpen(false);
  };

  return (
    <div className="relative">
      {!isOpen ? (
        <button
          onClick={() => setIsOpen(true)}
          className="p-2 hover:bg-white/10 rounded-full transition-colors"
        >
          <Search className="w-5 h-5 text-amber-400" />
        </button>
      ) : (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-64 sm:w-80 bg-white rounded-full shadow-2xl p-1.5 flex items-center gap-2 border-2 border-amber-400">
          <Search className="w-4 h-4 text-amber-600 ml-3 flex-shrink-0" />
          <input
            type="text"
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Search designs..."
            className="flex-1 bg-transparent outline-none text-navy-900 placeholder-gray-400 text-sm py-1"
            autoFocus
          />
          <button
            onClick={clearSearch}
            className="p-1.5 hover:bg-red-50 rounded-full transition-colors flex-shrink-0"
          >
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      )}
    </div>
  );
}
