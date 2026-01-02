import { assets } from "../../assets/assets";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img src={assets.profile_icon} alt="" />
          <p>You can also reach us on these media platforms.</p>
          <div className="footer-social-icon">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.tikTok_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
          </div>
        </div>

        {/* short info and contact info */}
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+233 554 444 324</li>
            <li>agyirifaustin@92.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        Copyright 2025 <em>@ agyirifaustin92@gmail.com</em>
      </p>
    </div>
  );
};

export default Footer;
