import React from 'react'
import "./Contact.css"

const Contact = () => {
  return (
    <>
     <section className="contact-section">
      <div className="contact-container">
        <h2>Свяжитесь с нами</h2>
        <p>
        Свяжитесь с нами и отправьте свои вопросы! ✅
        </p>

        <form className="contact-form">
          <div className="form-group">
            <input type="text" placeholder="Имя" required />
          </div>
          <div className="form-group">
            <input type="email" placeholder="Ваш email" required />
          </div>
          <div className="form-group">
            <textarea placeholder="Ваше сообщение" rows="5" required></textarea>
          </div>
          <button type="submit">Отправить</button>
        </form>
      </div>
    </section>
    </>
  )
}

export default Contact