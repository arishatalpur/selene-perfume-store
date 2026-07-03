import { FiAward, FiUser, FiShield } from "react-icons/fi";

function WhyChooseUs() {
  return (
    <section className="features-section">
      <h2>The Essence of Luxury</h2>

      <div className="features-line"></div>

      <p className="features-subtitle">
        We create elegant perfume moments with premium scents, refined packaging,
        and a smooth shopping experience.
      </p>

      <div className="features">
        <div className="feature">
          <div className="icon">
          <FiAward />
          </div>
          <h3>Quality</h3>
          <p>Premium fragrances selected for long-lasting elegance.</p>
        </div>

        <div className="feature">
          <div className="icon">
          <FiUser />
          </div>
          <h3>Identity</h3>
          <p>Scents that match your personality and style.</p>
        </div>

        <div className="feature">
          <div className="icon">
          <FiShield />
          </div>
          <h3>Experience</h3>
          <p>Luxury packaging and a memorable shopping journey.</p>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;