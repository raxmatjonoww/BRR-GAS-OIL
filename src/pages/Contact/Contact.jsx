import React, { useState } from "react";
import { FiUser, FiPhone, FiMail } from "react-icons/fi";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });

  const [loading, setLoading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const botToken = "YOUR_BOT_TOKEN";
    const chatId = "YOUR_CHAT_ID";
    const message = `
Имя: ${formData.name}
Телефон: ${formData.phone}
Email: ${formData.email}
    `;

    try {
      await fetch(
        `https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(message)}`
      );

      setLoading(false);
      setFormData({ name: "", phone: "", email: "" });
      setModalVisible(true);

      // Modal 4 soniyadan keyin yo'qoladi
      setTimeout(() => setModalVisible(false), 4000);
    } catch (error) {
      console.error(error);
      setLoading(false);
      alert("Произошла ошибка. Попробуйте снова.");
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-left">
          <h2>Затрудняетесь с выбором?</h2>
          <p>Заполните форму и мы перезвоним вам в ближайшее время</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <FiUser className="icon" />
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label>Ваше имя</label>
          </div>

          <div className="input-group">
            <FiPhone className="icon" />
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label>Ваш телефон</label>
          </div>

          <div className="input-group">
            <FiMail className="icon" />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder=" "
              required
            />
            <label>Ваша почта</label>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? <span className="loader"></span> : "Отправить"}
          </button>
        </form>
      </div>

      {modalVisible && (
        <div className="modal-overlay">
          <div className="modal-content">
            <span className="modal-check">✔</span>
            <p>Спасибо! Данные успешно отправлены. Дождитесь ответа Админа</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Contact;
