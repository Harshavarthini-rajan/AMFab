import React, { useEffect } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Products from "./components/Products";
import Contact from "./components/Contact";
import "./App.css";

function App() {
  // Scroll animation using IntersectionObserver
  useEffect(() => {
    const sections = document.querySelectorAll(".section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.2 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => sections.forEach((s) => observer.unobserve(s));
  }, []);

  return (
    <div>
      <Header />
      <main>
        <Home />
        <About />
        <Products />
        <Contact />
      </main>
      <footer className="footer">
        <p>© 2025 AM Fabrics. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

