import "../assets/css/TopBar.css";
import logo from "../assets/images/logo.png";
import cart from "../assets/images/cart.png"
import { Link } from "react-router-dom";
function TopBar() {
  return (
    <div className="topbar-container">
      {/* Logo */}
      <div className="topbar-left">
        <Link to="/home"><img src={logo} alt="logo" className="topbar-logo" /></Link>

      </div>

      {/* Search */}
      <div className="topbar-search">
        <input
          type="text"
          placeholder="🔍  Search here..."
          className="search-input"
        />
        <button className="search-btn">Search</button>
      </div>

      {/* Buttons */}
      <div className="topbar-right">
        <button className="cart-btn"><img src={cart} alt="cart" className="cart" /></button>
        <div className="dropdown">
          <button className="btn btn-secondary dropdown-toggle register-btn" type="button" id="dropdownMenuButton1" data-bs-toggle="dropdown" aria-expanded="false">
            Register
          </button>
          <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
            <li><Link className="dropdown-item" to={`/sellerRegister`}>As a Seller</Link></li>
            <li><Link className="dropdown-item" to={`/buyerRegister`}>As a Buyer</Link></li>
          </ul>
        </div>
        <Link className="btn btn-dark login-btn" to={`/login`}>Login</Link>
      </div>
    </div>
  );
}

export default TopBar;
