import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import "./Order.css";

const Order = () => {
  return (
    <section className="order-section">
      <div className="order-container">
         <div className="order-content">
          <h2 className="order-title">Готовы сделать заказ?</h2>
          <p className="order-text">
            Свяжитесь с нами сегодня для получения информации о ценах и
            оформления заказа на наши высококачественные нефтепродукты.
          </p>

          <div className="order-buttons">
            <Link to="/contact" className="order-btn primary">
              Свяжитесь с Нами
              <ChevronRight className="order-icon" />
            </Link>

            <Link to="/products" className="order-btn outline">
              Просмотр Продуктов
              <ChevronRight className="order-icon" />
            </Link>
          </div>
        </div>
        {/* MAP */}
        <div className="order-map">
          <iframe
            src="https://yandex.com/map-widget/v1/?um=constructor%3Ada681460fa0e7f50d87884ac5e8c7ae489c9afa4fd409a87fb951055b7b2b9f4&amp;source=constructor"
            width="100%"
            height="100%"
            frameBorder="0"
            title="map"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Order;
