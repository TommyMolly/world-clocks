import { useState, useEffect } from "react";

export default function AnalogClock({ offset, name, onRemove }) {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const localTime = new Date(time.getTime() + offset * 3600_000);

  const seconds = localTime.getSeconds();
  const minutes = localTime.getMinutes();
  const hours = localTime.getHours() % 12;

  const secondDeg = seconds * 6; 
  const minuteDeg = minutes * 6 + seconds * 0.1; 
  const hourDeg = hours * 30 + minutes * 0.5; 

  return (
    <div className="analog-clock-card">
      <div className="analog-header">
        <span>{name}</span>
        <button className="clock-remove" onClick={onRemove}>×</button>
      </div>
      <div className="analog-clock">
        <div className="hand hour" style={{ transform: `rotate(${hourDeg}deg)` }} />
        <div className="hand minute" style={{ transform: `rotate(${minuteDeg}deg)` }} />
        <div className="hand second" style={{ transform: `rotate(${secondDeg}deg)` }} />
        <div className="center-dot" />
      </div>
    </div>
  );
}
