const Hero = () => {
  return (
    <section className="hero">
      {/* <button className="slider-btn left">❮</button> */}

      <div className="hero-content">
        <h1>Build Modern Web Apps Faster</h1>
        <p>
          Create stunning web apps with clean design, powerful components
          and modern architecture.
        </p>

        <div className="hero-buttons">
          <button className="btn-light">Get Started</button>
          <button className="btn-outline">Learn More</button>
        </div>
      </div>

      {/* <button className="slider-btn right">❯</button> */}
    </section>
  );
};

export default Hero;
