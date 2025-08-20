// App.jsx
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import CursorTrail from "./components/CursorTrail/CursorTrail";
import Order from "./components/Order/Order";
import Footer from './components/Footer/Footer';
import logo from './assets/logo.png'; // logoningiz yo'li
import Contact from './components/Contact/Contact';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 2 soniya loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div style={styles.loadingWrapper}>
        <img src={logo} alt="Logo" style={styles.logo} />
      </div>
    );
  }

  return (
    <Router>
      <CursorTrail/>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact/>} />
        {/* Keyinchalik boshqa sahifalarni shu yerga qo'shishingiz mumkin */}
      </Routes>
      <Order />
      <Footer/>
    </Router>
  );
}

const styles = {
  loadingWrapper: {
    width: '100%',
    height: '90vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  logo: {
    width: '150px', 
    animation: 'pulse 1s infinite',
  },
};

export default App;
