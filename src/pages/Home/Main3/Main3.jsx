import React from "react";
import "./Main3.css";
import aboutImage from "../../../assets/fuel_opt.png"; // rasm manzilingiz

const Main3 = () => {
  return (
    <div className="Main3">
      <div className="Main3__container">
        <div className="Main3-content">
          <div className="Main3-image">
            <img src={aboutImage} alt="О нас BRR Gas Oil" />
          </div>
          <div className="Main3-text">
            <div className="company-services">
              <h3>Наша компания:</h3>
              <ul>
                <li>
                  предлагает свои услуги клиентам, которые нуждаются в
                  качественном смазочном материале для техники;
                </li>
                <li>
                  дает рекомендации по технике использования масла, его замене и
                  уходу за техникой;
                </li>
                <li>
                  помогает клиентам понять важность регулярной замены масла и в
                  каких условиях необходимо делать это чаще.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Main3;
