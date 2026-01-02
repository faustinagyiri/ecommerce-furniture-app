/* eslint-disable react/prop-types */
import { useState } from "react";
import { assets } from "../../assets/assets";
import "./LoginPopup.css";

// showlogin has being pass into this component as props
const LoggingPopup = ({ setShowLogin }) => {
  // currentState is set to Login in the browser
  const [currentState, setCurrentState] = useState("Login");

  // This component contains the login and signing section
  return (
    <div className="login-popup">
      <div className="login-container">
        <form className="login-popup-container">
          <div className="login-popup-title">
            <h2>{currentState}</h2>
            <img
              onClick={() => setShowLogin(false)}
              src={assets.times_icon}
              alt=""
            />
          </div>
          <div className="login-popup-inputs">
            {currentState === "Login" ? (
              <></>
            ) : (
              <input type="text" placeholder="Your name" required />
            )}
            <input type="email" placeholder="Your email" required />
            <input type="password" placeholder="Password" required />
          </div>
          <button>
            {currentState === "Sign Up" ? "Create account" : "Login"}
          </button>
          <div className="login-popup-condition">
            <input type="checkbox" required />
            <p>By continuing, i agree to the terms of use and privacy policy</p>
          </div>

          {currentState === "Login" ? (
            <p>
              Create a new account?
              <span onClick={() => setCurrentState("Sign Up")}>Click here</span>
            </p>
          ) : (
            <p>
              Already have an account?
              <span onClick={() => setCurrentState("Login")}>Login here</span>
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

// mount this component in the app component
export default LoggingPopup;
