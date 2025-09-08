import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import CursorTrail from "./components/CursorTrail/CursorTrail";
import Order from "./components/Order/Order";
import Footer from './components/Footer/Footer';
import logo from './assets/logo.png';
import Contact from './pages/Contact/Contact';
import Gasoiline from "./pages/Gasoline/Gasoline";
import WeOffer from "./pages/WeOffer/WeOffer";
import Products from './pages/Products/Products';
import Blog from './pages/Blog/Blog';
import './App.css';

function App() {
  const [loading, setLoading] = useState(true);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.pageYOffset > 400) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 400) {
        setShowScroll(false);
      }
    };

    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <div style={styles.loadingWrapper}>
        <img src={logo} alt="Logo" style={styles.logo} />
      </div>
    );
  }

  return (
    <Router>
      <CursorTrail />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/gasoline" element={<Gasoiline />} />
        <Route path="/products" element={<Products />} />
        <Route path="/weoffer" element={<WeOffer />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Order />
      <Footer />

      {showScroll && (
        <button className="scroll-to-top" onClick={scrollToTop}>
          <FontAwesomeIcon icon={faArrowUp} />
        </button>
      )}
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
