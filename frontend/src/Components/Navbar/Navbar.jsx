/* eslint-disable react/prop-types */
import "./Navbar.css";

import { assets } from "../../assets/assets";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { StoreContext } from "../../context/StoreContext";

// navbar section which contains home, menu, mobile and contact us buttons.
const Navbar = ({ setShowLogin }) => {
  const [kk, setKK] = useState("home");

  // getTotalCartAmount has being rendered in the navbar with the useContext, and storeContext is passes inside the useContext as an argument
  const { getTotalCartAmount } = useContext(StoreContext);

  return (
    <div className="navbar">
      <Link to="/">
        <h2 className="logo">
          P Zet <p>Collections</p>
        </h2>
      </Link>
      <ul className="navbar-menu">
        <Link
          to="/"
          onClick={() => setKK("home")}
          className={kk === "home" ? "active" : ""}
        >
          Home
        </Link>
        /
        <a
          href="#explore-menu"
          onClick={() => setKK("menu")}
          className={kk === "menu" ? "active" : ""}
        >
          Menu
        </a>
        <a
          href="#app-download"
          onClick={() => setKK("mobile-app")}
          className={kk === "mobile-app" ? "active" : ""}
        >
          Mobile app
        </a>
        <a
          href="#footer"
          onClick={() => setKK("contact-us")}
          className={kk === "contact-us" ? "active" : ""}
        >
          contact us
        </a>
      </ul>

      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <div className="navbar-search-icon">
          {/* this image icon has being mounted in the Link tag   */}
          <Link to="/cart">
            <img src={assets.basket_icon} alt="" />
          </Link>

          {/* the logic on the cart section,to display dot in the cart if user select product */}
          <div className={getTotalCartAmount() === 0 ? "" : "dot"}></div>
        </div>
        {/* passing setShowlogin as props */}
        <button onClick={() => setShowLogin(true)}>sign in</button>
      </div>
    </div>
  );
};

export default Navbar;
