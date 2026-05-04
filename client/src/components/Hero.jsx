import { useEffect, useState } from "react";
import "./Hero.css";

const slides = [
  {
    title: "Goodness of Nature 🌿",
    subtitle: "Fresh & Organic Products",
  },
  {
    title: "Boost Your Health 💚",
    subtitle: "100% Natural & Pure",
  },
  {
    title: "Farm to Home 🚜",
    subtitle: "Directly From Farmers",
  },
];

function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const prev = () =>
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <div className="hero">
      <button className="nav left" onClick={prev}>‹</button>

      <div className="hero-text">
        <h1>{slides[index].title}</h1>
        <p>{slides[index].subtitle}</p>
        <button>Shop Now</button>
      </div>

      <button className="nav right" onClick={next}>›</button>

      <div className="dots">
        {slides.map((_, i) => (
          <span
            key={i}
            className={i === index ? "dot active" : "dot"}
            onClick={() => setIndex(i)}
          />
        ))}
      </div>
    </div>
  );
}

export default Hero;