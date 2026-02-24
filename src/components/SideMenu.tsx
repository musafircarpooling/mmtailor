import { X, Home, Tag, Sparkles, Phone, Info, Crown, MapPin, Clock, Scissors, ShoppingBag } from 'lucide-react';

interface SideMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: string) => void;
}

export function SideMenu({ isOpen, onClose, onNavigate }: SideMenuProps) {
  const menuItems = [
    { icon: Home, label: 'Home', value: 'home' },
    { icon: Sparkles, label: 'Featured Collection', value: 'featured' },
    { icon: Tag, label: 'Flash Sale', value: 'flash-sale' },
    { icon: Crown, label: "Shalwar Qameez", value: 'products' },
    { icon: Scissors, label: "Custom Stitching", value: 'products' },
    { icon: ShoppingBag, label: "Unstitched Fabric", value: 'products' },
    { icon: Phone, label: 'Contact Us', value: 'contact' },
    { icon: Info, label: 'About Us', value: 'contact' },
  ];

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={onClose} />
      )}

      <div
        className={`fixed top-0 left-0 h-full w-80 bg-gradient-to-b from-navy-900 via-navy-800 to-navy-900 text-white z-50 transform transition-transform duration-300 shadow-2xl ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-amber-500/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl flex items-center justify-center shadow-lg">
                  <span className="text-navy-900 font-black text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>MM</span>
                </div>
                <div>
                  <h2 className="font-bold text-lg text-amber-400" style={{ fontFamily: "'Playfair Display', serif" }}>MM Tailor & Cloth</h2>
                  <p className="text-[10px] text-amber-200/50 tracking-widest uppercase">Menu</p>
                </div>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-xl transition-colors">
                <X className="w-5 h-5 text-amber-400" />
              </button>
            </div>
          </div>

          {/* Menu Items */}
          <div className="flex-1 overflow-y-auto py-3 scrollbar-luxury">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => { onNavigate(item.value); onClose(); }}
                className="w-full flex items-center gap-4 px-6 py-3.5 hover:bg-white/5 transition-all text-left group"
              >
                <div className="w-9 h-9 bg-amber-500/10 rounded-xl flex items-center justify-center group-hover:bg-amber-500/20 transition-colors border border-amber-500/10">
                  <item.icon className="w-4 h-4 text-amber-400" />
                </div>
                <span className="text-amber-100 font-medium text-sm group-hover:text-amber-300 transition-colors">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Footer */}
          <div className="p-5 border-t border-amber-500/20 bg-black/20 space-y-3">
            <p className="text-amber-400 font-bold text-xs uppercase tracking-wider">Contact Info</p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-100/60 text-xs">
                <Phone className="w-3.5 h-3.5 text-amber-500" />
                <span>0335-9816508</span>
              </div>
              <div className="flex items-center gap-2 text-amber-100/60 text-xs">
                <MapPin className="w-3.5 h-3.5 text-amber-500" />
                <span>Satar Choke, Attock City</span>
              </div>
              <div className="flex items-center gap-2 text-amber-100/60 text-xs">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>10 AM – 10 PM (Mon-Sat)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
