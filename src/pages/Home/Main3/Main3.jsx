import React from "react";
import { Link } from "react-router-dom";
import { Droplets, Fuel, Car, ArrowRight } from "lucide-react";
import "./Main3.css";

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
          {/* Card 1 */}
          <div className="glass-card">
            <div className="icon-wrapper green pulse">
              <Droplets size={36} />
            </div>
            <h3 className="card-title">Премиальные Смазочные Материалы</h3>
            <p className="card-text">
              Мы предлагаем широкий ассортимент моторных масел и смазочных
              материалов от надежных мировых брендов.
            </p>
            <Link to="/products?category=oil" className="card-link green">
              Подробнее <ArrowRight className="icon" />
            </Link>
          </div>

          {/* Card 2 */}
          <div className="glass-card">
            <div className="icon-wrapper orange pulse">
              <Fuel size={36} />
            </div>
            <h3 className="card-title">Качественное Топливо</h3>
            <p className="card-text">
              Наш бензин марок 92 и 95 обеспечивает оптимальную
              производительность для любых транспортных средств.
            </p>
            <Link to="/products?category=gasoline" className="card-link orange">
              Подробнее <ArrowRight className="icon" />
            </Link>
          </div>

          {/* Card 3 */}
          <div className="glass-card">
            <div className="icon-wrapper blue pulse">
              <Car size={36} />
            </div>
            <h3 className="card-title">Автомобильный Уход</h3>
            <p className="card-text">
              Решения для обслуживания автомобилей с широким выбором
              специализированных продуктов.
            </p>
            <Link to="/products?category=accessories" className="card-link blue">
              Подробнее <ArrowRight className="icon" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Main3;
