import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./WeOffer.css";

import truck from "../../assets/truck.png";
import factory from "../../assets/factory.webp";
import worker from "../../assets/worker.png";

const sections = [
  {
    id: 1,
    title: "Транспорт",
    img: truck,
    items: [
      "Моторные масла",
      "Трансмиссионные масла для АКПП, МКПП, раздаточных коробок, главных передач и дифференциалов",
      "Гидравлические масла",
      "Охлаждающие жидкости и ингибиторы коррозии",
      "Смазочные материалы",
      "Жидкости для ГУР",
      "Тормозные жидкости",
      "Очистители топливной системы",
    ],
  },
  {
    id: 2,
    title: "Лёгкая промышленность",
    img: factory,
    items: [
      "Моторные масла",
      "Универсальные тракторные масла (STOU)",
      "Трансмиссионные масла для трансмиссий и силовых передач (TDTO)",
      "Компрессорные масла",
      "Редукторные масла",
      "Масла для цепей",
      "Охлаждающие масла",
      "Пластичные смазки",
      "Смазочно-охлаждающие жидкости",
    ],
  },
  {
    id: 3,
    title: "Тяжёлая промышленность",
    img: worker,
    items: [
      "Моторные масла",
      "Трансмиссионные масла для раздаточных коробок, главных передач и дифференциалов",
      "Редукторные масла",
      "Гидравлические масла",
      "Смазочные материалы",
      "Охлаждающие жидкости и ингибиторы коррозии",
      "Масла для цепей",
      "Компрессорные масла",
    ],
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

const WeOffer = () => {
  const navigate = useNavigate();

  const handleContactClick = () => {
    navigate("/contact");
  };

  return (
    <section className="weoffer">
      <div className="weoffer__container">
        <h2 className="weoffer-title">
          Что мы предлагаем для вашего производства
        </h2>
        <p className="weoffer-subtitle">
          Для более детальной консультации свяжитесь с нами
        </p>

        <div className="weoffer-grid">
          {sections.map((section, index) => (
            <motion.div
              key={section.id}
              className="weoffer-card"
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={cardVariants}
            >
              <div className="weoffer-card-header">
                <img
                  src={section.img}
                  alt={section.title}
                  className="weoffer-card-image"
                />
                <div className="weoffer-card-overlay" />
                <h3 className="weoffer-card-title">{section.title}</h3>
              </div>

              <div className="weoffer-card-body">
                <ul className="weoffer-card-list">
                  {section.items.map((item, idx) => (
                    <li key={idx} className="weoffer-card-item">
                      <CheckCircle size={18} className="weoffer-icon" />
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  className="weoffer-card-button"
                  onClick={handleContactClick}
                >
                  Подробнее
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WeOffer;
