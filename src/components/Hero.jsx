import heroBg from "../assets/hero-bg.jpg";

function Hero() {
  return (
    <section
      className="hero"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="hero-content">
        <p>NEW COLLECTION</p>
        <h1>Luxury<br />Fragrances</h1>
        <span>Discover timeless perfumes crafted with elegance and sophistication.</span>
        <button>SHOP NOW</button>
      </div>
    </section>
  );
}

export default Hero;