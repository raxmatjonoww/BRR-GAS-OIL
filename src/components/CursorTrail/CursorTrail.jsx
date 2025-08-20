import React, { useEffect } from "react";
import "./CursorTrail.css";

const CursorTrail = () => {
  useEffect(() => {
    // Mobil qurilma ekanligini tekshirish funksiyasi
    const isMobileDevice = () => {
      const userAgent = navigator.userAgent || navigator.vendor || window.opera;
      // Quyidagi so'zlar mobil qurilmalar user-agentlarida bo'ladi
      return /android|iphone|ipad|ipod|blackberry|windows phone/i.test(userAgent);
    };

    if (isMobileDevice()) {
      return; // Agar mobil qurilma bo'lsa, kodni to'xtatamiz
    }

    const numParticles = 1;
    const particles = [];

    for (let i = 0; i < numParticles; i++) {
      const div = document.createElement("div");
      div.classList.add("trail-dot");
      document.body.appendChild(div);
      particles.push({ el: div, x: window.innerWidth / 2, y: window.innerHeight / 2 });
    }

    let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      let x = mouse.x;
      let y = mouse.y;

      particles.forEach((p) => {
        p.x += (x - p.x) * 0.2;
        p.y += (y - p.y) * 0.2;
        p.el.style.transform = `translate(${p.x}px, ${p.y}px)`;
        x = p.x;
        y = p.y;
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      particles.forEach((p) => document.body.removeChild(p.el));
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return null;
};

export default CursorTrail;