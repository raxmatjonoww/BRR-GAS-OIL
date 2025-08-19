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

            {/* <div className="company-services">
              <h3>Наша компания:</h3>
              <ul>
                <li>предлагает свои услуги клиентам, которые нуждаются в качественном смазочном материале для техники;</li>
                <li>дает рекомендации по технике использования масла, его замене и уходу за техникой;</li>
                <li>помогает клиентам понять важность регулярной замены масла и в каких условиях необходимо делать это чаще.</li>
              </ul>
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main2;
