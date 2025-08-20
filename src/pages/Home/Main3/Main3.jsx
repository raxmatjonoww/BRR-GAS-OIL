import React from "react";
import { Link } from "react-router-dom";
import { Droplets, Fuel, Car, ArrowRight } from "lucide-react";
import "./Main3.css";

const services = [
  {
    id: 1,
    icon: <Droplets size={36} />,
    title: "Премиальные Смазочные Материалы",
    text: "Мы предлагаем широкий ассортимент моторных масел и смазочных материалов от надежных мировых брендов.",
    link: "/products?category=oil",
    color: "green",
  },
  {
    id: 2,
    icon: <Fuel size={36} />,
    title: "Качественное Топливо",
    text: "Наш бензин марок 92 и 95 обеспечивает оптимальную производительность для любых транспортных средств.",
    link: "/products?category=gasoline",
    color: "orange",
  },
  {
    id: 3,
    icon: <Car size={36} />,
    title: "Автомобильный Уход",
    text: "Решения для обслуживания автомобилей с широким выбором специализированных продуктов.",
    link: "/products?category=accessories",
    color: "blue",
  },
];

const Main3 = () => {
  return (
    <section className="services-section">
      {/* Background animation */}
      <div className="animated-bg"></div>

      <div className="container">
        {/* Header */}
        <div className="section-header">
          <h2 className="title-gradient">Наши Услуги</h2>
          <p className="description">
            Мы поставляем высококачественные нефтепродукты для удовлетворения
            всех ваших автомобильных и промышленных потребностей.
          </p>
        </div>

        {/* Services grid */}
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="glass-card">
              <div className={`icon-wrapper ${service.color} pulse`}>
                {service.icon}
              </div>
              <h3 className="card-title">{service.title}</h3>
              <p className="card-text">{service.text}</p>
              <Link to={service.link} className={`card-link ${service.color}`}>
                Подробнее <ArrowRight className="icon" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Main3;
