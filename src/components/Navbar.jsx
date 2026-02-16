const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">MyBrand</div>

      <ul className="nav-links">
        <li>Home</li>
        <li>Features</li>
        <li>Pricing</li>
        <li>Contact</li>
      </ul>

      <button className="btn-primary">Get Started</button>
    </nav>
  );
};

export default Navbar;
