import React, { useEffect, useMemo, useRef, useState } from "react";
import { FiTrendingUp, FiTrendingDown, FiMinus, FiRefreshCw, FiDroplet } from "react-icons/fi";
import "./Gasoline.css";
const Gasoiline = ({ prices, currency = "сўм/л", lastUpdated, onRefresh }) => {
  const prevPrices = useRef(prices);
  const [pulse, setPulse] = useState(false);

  // Trend’ni hisoblash
  const trends = useMemo(() => {
    const make = (curr, prev) => {
      if (prev == null) return "same";
      if (curr > prev) return "up";
      if (curr < prev) return "down";
      return "same";
    };
    return {
      ai92: make(prices?.ai92, prevPrices.current?.ai92),
      ai95: make(prices?.ai95, prevPrices.current?.ai95),
    };
  }, [prices]);

  // Narxlar o‘zgarsa vizual pulse
  useEffect(() => {
    if (
      prevPrices.current?.ai92 !== prices?.ai92 ||
      prevPrices.current?.ai95 !== prices?.ai95
    ) {
      setPulse(true);
      const t = setTimeout(() => setPulse(false), 600);
      prevPrices.current = prices;
      return () => clearTimeout(t);
    }
  }, [prices]);

  const formatDate = (d) => {
    if (!d) return "—";
    try {
      const dt = typeof d === "string" ? new Date(d) : d;
      return dt.toLocaleString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return String(d);
    }
  };

  const TrendIcon = ({ trend }) => {
    if (trend === "up") return <FiTrendingUp className="trend up" aria-label="Oshdi" />;
    if (trend === "down") return <FiTrendingDown className="trend down" aria-label="Tushdi" />;
    return <FiMinus className="trend same" aria-label="O‘zgarmadi" />;
  };

  return (
    <section className="gas-section" aria-labelledby="gas-title">
      <div className={`gas-container ${pulse ? "pulse" : ""}`}>
        <header className="gas-header">
          <div className="gas-title-wrap">
            <FiDroplet className="gas-drop" />
            <h2 id="gas-title">Benzin narxlari</h2>
          </div>
          <div className="gas-meta">
            <span className="gas-updated">
              Oxirgi yangilanish: <strong>{formatDate(lastUpdated)}</strong>
            </span>
            <button
              className="gas-refresh"
              type="button"
              onClick={onRefresh}
              title="Yangilash"
              aria-label="Narxlarni yangilash"
              disabled={!onRefresh}
            >
              <FiRefreshCw />
              <span>Yangilash</span>
            </button>
          </div>
        </header>

        <div className="gas-grid">
          {/* AI-92 card */}
          <article className="gas-card" role="group" aria-label="AI-92">
            <div className="gas-card-top">
              <span className="gas-badge badge-92">AI-92</span>
              <TrendIcon trend={trends.ai92} />
            </div>
            <div className="gas-price">
              {prices?.ai92?.toLocaleString("ru-RU") ?? "—"}
              <span className="gas-currency">{currency}</span>
            </div>
            <ul className="gas-details">
              <li>Standart benzin (RON 92)</li>
              <li className="hint">Ko‘p tarqalgan kundalik foydalanish uchun</li>
            </ul>
          </article>

          {/* AI-95 card */}
          <article className="gas-card" role="group" aria-label="AI-95">
            <div className="gas-card-top">
              <span className="gas-badge badge-95">AI-95</span>
              <TrendIcon trend={trends.ai95} />
            </div>
            <div className="gas-price">
              {prices?.ai95?.toLocaleString("ru-RU") ?? "—"}
              <span className="gas-currency">{currency}</span>
            </div>
            <ul className="gas-details">
              <li>Yuqori oktan (RON 95)</li>
              <li className="hint">Yuqori siqimli dvigatellar uchun mos</li>
            </ul>
          </article>
        </div>

        <footer className="gas-footer">
          <span className="legend">
            <FiTrendingUp className="legend-ico up" /> oshdi
          </span>
          <span className="legend">
            <FiTrendingDown className="legend-ico down" /> tushdi
          </span>
          <span className="legend">
            <FiMinus className="legend-ico same" /> o‘zgarmadi
          </span>
        </footer>
      </div>
    </section>
  );
};

export default Gasoiline;
