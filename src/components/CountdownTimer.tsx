import { useState, useEffect } from 'react';

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState(5 * 60); // 5 minutes in seconds

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="inline-flex items-center justify-center gap-2 text-4xl md:text-5xl font-black text-primary animate-pulse">
      <span className="tabular-nums">{String(minutes).padStart(2, '0')}</span>
      <span>:</span>
      <span className="tabular-nums">{String(seconds).padStart(2, '0')}</span>
    </div>
  );
};

export default CountdownTimer;
