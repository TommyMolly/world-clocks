import { useEffect, useMemo, useState } from "react";
import { useInterval } from "../hooks/useInterval";
import { computeTime } from "../utils/time";

export default function ClockCard({ id, name, offset, onRemove }) {
  const [now, setNow] = useState(() => Date.now());

  useInterval(() => setNow(Date.now()), 1000);

  const time = useMemo(() => computeTime(now, offset), [now, offset]);
  const gmtLabel = offset === 0 ? "GMT" : `GMT${offset > 0 ? "+" : ""}${offset}`;

  return (
    <div className="clock-card">
      <div>
        <div className="clock-name">{name}</div>
        <div className="clock-gmt">{gmtLabel}</div>
        <div className="clock-time">{time}</div>
      </div>
      <button className="clock-remove" onClick={() => onRemove(id)}>
        ×
      </button>
    </div>
  );
}
