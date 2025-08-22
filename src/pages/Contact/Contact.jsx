import React, { useState, useEffect } from "react";
import { FiUser, FiPhone, FiMail } from "react-icons/fi";
import "./Contact.css";
import successSound from "../../assets/succes.mp3";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const botToken = "7583617431:AAFebe57oe7hsU6tNxI62DorgcpUfyI6XSo"; // Bot tokenni yoz
    const chatIds = ["5507546111", "1910387372"]; // 🔥 Bir nechta chatId massivda

    const now = new Date();
    const days = [
      "Воскресенье",
      "Понедельник",
      "Вторник",
      "Среда",
      "Четверг",
      "Пятница",
      "Суббота",
    ];
    const dayName = days[now.getDay()];
    const time = now.toLocaleTimeString("ru-RU", {
      hour: "2-digit",
      minute: "2-digit",
    });
    const date = now.toLocaleDateString("ru-RU");

    const msg = `📩 Новая заявка:\n\n👤 Имя: ${formData.name}\n📞 Телефон: ${formData.phone}\n✉️ Email: ${formData.email}\n📅 Дата: ${date}\n🕒 Время: ${time}\n📌 День: ${dayName}`;

    try {
      // 🔥 Har bir chatId ga alohida yuboriladi
      await Promise.all(
        chatIds.map((id) =>
          fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ chat_id: id, text: msg }),
          })
        )
      );

      // 🔔 Ovoz
      const audio = new Audio(successSound);
      audio.volume = 1.0;
      audio.play();

      setFormData({ name: "", phone: "", email: "" });
      setModal(true);
      setTimeout(() => setModal(false), 3500);
    } catch (err) {
      alert("❌ Ошибка: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-left">
          <h2>
            Затрудняетесь <br /> с выбором?
          </h2>
          <p>Заполните форму и мы перезвоним вам в ближайшее время</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <FiUser className="icons" />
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
            <FiPhone className="icons" />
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
            <FiMail className="icons" />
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

      {modal && (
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
