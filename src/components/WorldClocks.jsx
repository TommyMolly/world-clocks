import { useState, useMemo } from "react";
import ClockCard from "./ClockCard";     
import AnalogClock from "./AnalogClock"; 
import "../index.css";

export default function WorldClocks() {
  const [name, setName] = useState("");
  const [offset, setOffset] = useState("");
  const [type, setType] = useState("digital");
  const [clocks, setClocks] = useState([]);

  const browserOffsetHours = useMemo(
    () => -new Date().getTimezoneOffset() / 60,
    []
  );

  function addClock(e) {
    e.preventDefault();
    const parsed = parseFloat(String(offset).replace(",", "."));
    if (Number.isNaN(parsed)) return;

    const newClock = {
      id: crypto?.randomUUID ? crypto.randomUUID() : Math.random().toString(36).slice(2),
      name: name.trim() || `Часы (${parsed >= 0 ? "+" : ""}${parsed})`,
      offset: parsed,
      type,
    };

    setClocks((prev) => [newClock, ...prev]);
    setName("");
    setOffset("");
    setType("digital");
  }

  function removeClock(id) {
    setClocks((prev) => prev.filter((c) => c.id !== id));
  }

  return (
    <div className="world-clocks">
      <h1>Мировые часы</h1>

      <form onSubmit={addClock} className="world-form">
        <input
          type="text"
          placeholder="Название"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          step="1"
          placeholder="Смещение от GMT"
          value={offset}
          onChange={(e) => setOffset(e.target.value)}
        />
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="digital">Цифровые</option>
          <option value="analog">Стрелочные</option>
        </select>
        <button type="submit" disabled={offset === ""}>
          Добавить
        </button>
      </form>

      <div className="browser-offset">
        Ваш часовой пояс: {browserOffsetHours >= 0 ? "+" : ""}
        {browserOffsetHours}
      </div>

      <div className="clock-list">
        {clocks.length === 0 ? (
          <div className="empty">Пока нет часов!</div>
        ) : (
          clocks.map((c) =>
            c.type === "digital" ? (
              <ClockCard
                key={c.id}
                id={c.id}
                name={c.name}
                offset={c.offset}
                onRemove={() => removeClock(c.id)}
              />
            ) : (
              <AnalogClock
                key={c.id}
                name={c.name}
                offset={c.offset}
                onRemove={() => removeClock(c.id)}
              />
            )
          )
        )}
      </div>
    </div>
  );
}
