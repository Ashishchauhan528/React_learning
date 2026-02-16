const Features = () => {
  const features = [
    {
      title: "Fast Performance",
      desc: "Lightning-fast load times and optimized performance."
    },
    {
      title: "Modern Design",
      desc: "Clean and contemporary interfaces."
    },
    {
      title: "Easy to Use",
      desc: "Simple APIs and intuitive components."
    },
    {
      title: "Secure & Reliable",
      desc: "Built with best security practices."
    },
    {
      title: "Responsive",
      desc: "Works perfectly on all devices."
    },
    {
      title: "24/7 Support",
      desc: "We are here whenever you need help."
    }
  ];

  return (
    <section className="features">
      <h2>Amazing Features</h2>
      <p className="subtitle">
        Everything you need to build modern web applications
      </p>

      <div className="feature-grid">
        {features.map((feature, index) => (
          <div className="card" key={index}>
            <h3>{feature.title}</h3>
            <p>{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;
