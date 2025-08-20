import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar/Navbar';
import Home from './pages/Home/Home';
import CursorTrail from "./components/CursorTrail/CursorTrail";
import Order from "./components/Order/Order";
import Footer from './components/Footer/Footer';


function App() {
  return (
    <Router>
      <CursorTrail/>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Keyinchalik boshqa sahifalarni shu yerga qo'shishingiz mumkin */}
      </Routes>
      <Order />
      <Footer/>
    </Router>
  );
}

export default App;
