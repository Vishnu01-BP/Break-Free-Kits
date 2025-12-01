import { useState, useEffect } from 'react';

export default function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 15,
    minutes: 42,
    seconds: 18
  });

  useEffect(() => {
    // Set countdown for 2 days, 15 hours, 42 minutes from now
    const countdownDate = new Date().getTime() + (2 * 24 * 60 * 60 * 1000) + (15 * 60 * 60 * 1000) + (42 * 60 * 1000);
    
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = countdownDate - now;
      
      if (distance > 0) {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      } else {
        // Reset countdown for demo purposes
        const newCountdown = new Date().getTime() + (2 * 24 * 60 * 60 * 1000) + (15 * 60 * 60 * 1000) + (42 * 60 * 1000);
        setTimeLeft({
          days: 2,
          hours: 15,
          minutes: 42,
          seconds: 18
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-center space-x-2 sm:space-x-4 mb-6 animate-fade-in-up">
      <div className="bg-red-500 text-white rounded-lg p-3 sm:p-4 text-center min-w-[60px] sm:min-w-[70px] shadow-lg animate-scale-in animate-delay-100 hover:scale-105 transition-transform duration-200">
        <div className="text-lg sm:text-2xl font-bold animate-pulse">{timeLeft.days.toString().padStart(2, '0')}</div>
        <div className="text-xs sm:text-sm">Days</div>
      </div>
      <div className="bg-red-500 text-white rounded-lg p-3 sm:p-4 text-center min-w-[60px] sm:min-w-[70px] shadow-lg animate-scale-in animate-delay-200 hover:scale-105 transition-transform duration-200">
        <div className="text-lg sm:text-2xl font-bold animate-pulse">{timeLeft.hours.toString().padStart(2, '0')}</div>
        <div className="text-xs sm:text-sm">Hours</div>
      </div>
      <div className="bg-red-500 text-white rounded-lg p-3 sm:p-4 text-center min-w-[60px] sm:min-w-[70px] shadow-lg animate-scale-in animate-delay-300 hover:scale-105 transition-transform duration-200">
        <div className="text-lg sm:text-2xl font-bold animate-pulse">{timeLeft.minutes.toString().padStart(2, '0')}</div>
        <div className="text-xs sm:text-sm">Minutes</div>
      </div>
      <div className="bg-red-500 text-white rounded-lg p-3 sm:p-4 text-center min-w-[60px] sm:min-w-[70px] shadow-lg animate-scale-in animate-delay-400 hover:scale-105 transition-transform duration-200">
        <div className="text-lg sm:text-2xl font-bold animate-pulse">{timeLeft.seconds.toString().padStart(2, '0')}</div>
        <div className="text-xs sm:text-sm">Seconds</div>
      </div>
    </div>
  );
}
