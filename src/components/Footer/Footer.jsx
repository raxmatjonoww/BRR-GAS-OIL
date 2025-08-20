import { Link } from "react-router-dom";
import { Phone, Instagram, Mail, Facebook } from "lucide-react";
import "./Footer.css";
import logo from "../../assets/logo.png";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Logo & About */}
        <div className="footer-about">
          <div className="footer-logo">
            <img src={logo} alt="BRR GAS OIL INTERNATIONAL" className="footer-logo-img" />
            <span className="footer-logo-text">
              BRR GAS OIL <br /> INTERNATIONAL
            </span>
          </div>
          <p className="footer-desc">
            <span>График работы:</span> <br />
            Понедельник – Пятница 9:00–18:00 <br />
            Суббота – Воскресенье: выходной
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-quick-links">
          <div>
            <h3 className="footer-title">Быстрые ссылки</h3>
            <ul className="footer-links">
              <li><Link to="/" className="footer-link">Главная</Link></li>
              <li><Link to="/" className="footer-link">Продукты</Link></li>
              <li><Link to="/" className="footer-link">Бензин</Link></li>
              <li><Link to="/" className="footer-link">Контакты</Link></li>
              <li><Link to="/" className="footer-link">Блог</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="footer-title">Продукты</h3>
            <ul className="footer-links">
              <li><Link to="/products?brand=mobil" className="footer-link">Масла Mobil</Link></li>
              <li><Link to="/products?brand=shell" className="footer-link">Масла Shell</Link></li>
              <li><Link to="/products?brand=tatneft" className="footer-link">Масла Татнефть</Link></li>
              <li><Link to="/products?category=gasoline" className="footer-link">Бензин 92/95</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="footer-title">Связаться с нами</h3>
            <ul className="footer-contacts">
              <li>
                <Phone size={30} className="icon-green" />
                <a href="tel:+998948000011">+998 (94) 800-00-11</a>
              </li>
              <li>
                <Instagram size={30} className="icon-orange" />
                <a href="https://www.instagram.com/brroilgas_uz" target="_blank" rel="noreferrer">brroilgas_uz</a>
              </li>
              <li>
                <Mail size={30} className="icon-blue" />
                <a href="mailto:info@brroilgas.uz">info@brroilgas.uz</a>
              </li>
              <li>
                <Facebook size={30} className="icon-blue" />
                <a href="https://www.facebook.com/brrgasoilinternational" target="_blank" rel="noreferrer">brrgasoilinternational</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} BRR GAS OIL INTERNATIONAL. Все права защищены.</p>
      </div>
    </footer>
  );
};

export default Footer;
