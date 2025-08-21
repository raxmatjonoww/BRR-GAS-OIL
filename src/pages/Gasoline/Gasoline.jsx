import React from "react";
import { useNavigate } from "react-router-dom";
import "./Gasoline.css";

const fuels = [
  { id: 1, title: "АИ-92 - К5", desc: "Автомобильный бензин" },
  { id: 2, title: "АИ-95 - К5", desc: "Автомобильный бензин" },
];

const Gasoline = () => {
  const navigate = useNavigate();

  const handleRedirect = () => {
    navigate("/contact");
  };

  return (
    <section className="gasoline">
      <div className="gasoline-header">
        <h1>Бензин</h1>
        <p>Широкий выбор по доступным ценам</p>
      </div>

      <div className="gasoline-cards">
        {fuels.map((fuel) => (
          <article key={fuel.id} className="gasoline-card">
            <h2>{fuel.title}</h2>
            <p>{fuel.desc}</p>
            <button className="card-btn" onClick={handleRedirect}>
              Подробнее
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Gasoline;
