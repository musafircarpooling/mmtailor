import { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';

export function FlashSaleTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 11,
    minutes: 45,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const TimeBox = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center">
      <div className="bg-navy-900 text-amber-400 px-3 py-2 rounded-lg shadow-lg min-w-[48px] text-center border border-amber-500/30">
        <span className="text-2xl font-black tracking-wider">{String(value).padStart(2, '0')}</span>
      </div>
      <span className="text-[10px] text-amber-100 mt-1 uppercase tracking-wider font-medium">{label}</span>
    </div>
  );

  return (
    <div className="inline-flex items-center gap-4 bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white py-3 px-6 rounded-xl shadow-xl">
      <div className="flex items-center gap-2">
        <Zap className="w-5 h-5 text-yellow-300 animate-pulse" fill="currentColor" />
        <span className="font-bold text-sm hidden sm:inline">Ends In:</span>
      </div>
      <div className="flex items-center gap-2">
        <TimeBox value={timeLeft.hours} label="Hrs" />
        <span className="text-2xl font-bold text-amber-300 mb-4">:</span>
        <TimeBox value={timeLeft.minutes} label="Min" />
        <span className="text-2xl font-bold text-amber-300 mb-4">:</span>
        <TimeBox value={timeLeft.seconds} label="Sec" />
      </div>
    </div>
  );
}
