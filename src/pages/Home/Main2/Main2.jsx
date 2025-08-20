import React from "react";
import "./Main2.css";
import aboutImage from "../../../assets/гсм-1.jpg"; // rasm manzilingiz

const Main2 = () => {
  return (
    <div className="Main2">
      <div className="Main2__container">
        <div className="Main2-content">
        <div className="Main2-image">
            <img src={aboutImage} alt="О нас BRR Gas Oil" />
          </div>
          <div className="Main2-text">
            <h2>О нас</h2>
            <p className="intro">
              BRR GAS OIL INTERNATIONAL - лидер узбекского рынка по моторным маслам в 2022 г.
            </p>

            <p className="description">
              Наши консультанты по ГСМ маслам – это профессионалы, которые имеют обширные знания о смазочных материалах и маслах для автомобилей и другой техники.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main2;
