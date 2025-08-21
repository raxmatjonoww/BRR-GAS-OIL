import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Droplets, Fuel } from "lucide-react";
import logo from "../../../assets/logo.png";
import "./Main.css";

const Main = () => {
  return (
    <div className="Main">
      <div className="Main__container">
        {/* Text Section */}
        <div className="Main-text">
          <h1>Масла и Топливо Премиум Качества</h1>
          <p>
            BRR GAS OIL INTERNATIONAL предлагает высококачественные масла Mobil, Shell и Tatneft,
            а также премиальный бензин марок 92/95 для всех ваших автомобильных потребностей.
          </p>

          {/* Buttons */}
          <div className="Main-buttons">
            <Link to="/products">
              <button className="primary-btn">
                Просмотреть Продукты
                <ChevronRight className="icon" />
              </button>
            </Link>
            <Link to="/contact">
              <button className="secondary-btn">
                Связаться с Нами
                <ChevronRight className="icon" />
              </button>
            </Link>
          </div>

          {/* Features */}
          <div className="Main-features">
            <div className="feature">
              <span className="icon-bg"><Droplets size={20} /></span>
              <span>Высокое качество</span>
            </div>
            <div className="divider"></div>
            <div className="feature">
              <span className="icon-bg orange-bg"><Fuel size={20} /></span>
              <span>Надежная доставка</span>
            </div>
          </div>
        </div>

        {/* Logo Section */}
        <div className="Main-logo">
          <div className="pulse-wrapper">
            <div className="pulse-circle"></div>
            <img src={logo} alt="BRR GAS OIL логотип" className="logo-img" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main;
