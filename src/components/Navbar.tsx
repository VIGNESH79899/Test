import "../styles/Nav.css";
import logo from "../image/Logo Icon.png";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="logo">
          <img src={logo} alt="Whitepace logo" className="logo-icon" />
          <span className="logo-text">whitepace</span>
        </div>
      </div>

      <div className="nav-center">
        <a href="#">Products</a>
        <a href="#">Solutions</a>
        <a href="#">Resources</a>
        <a href="#">Pricing</a>
      </div>

      <div className="nav-right">
        <button className="login-btn">Login</button>
        <button className="trial-btn">
          Try Whitepace free →
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
