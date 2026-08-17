import { useEffect, useState } from "react";

const diff = (deadline) => {
  const distance = deadline - Date.now();
  if (distance <= 0) return { hours: 0, minutes: 0, seconds: 0, expired: true };
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);
  return { hours, minutes, seconds, expired: false };
};

const CountdownTimer = ({ deadline }) => {
  const [time, setTime] = useState(() => diff(deadline));

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(diff(deadline));
    }, 1000);
    return () => clearInterval(interval);
  }, [deadline]);

  const colorClass = time.expired
    ? "text-attention"
    : time.hours < 2
    ? "text-attention"
    : time.hours < 6
    ? "text-warning"
    : "text-primary";

  const formatted = time.expired
    ? "Expired"
    : time.hours > 0
    ? `${time.hours}h ${time.minutes}m`
    : `${time.minutes}m ${time.seconds}s`;

  return (
    <div className="countdown-timer">
      <div className={`${colorClass} countdown-value font-semibold text-sm`}>{formatted}</div>
    </div>
  );
};

export default CountdownTimer;