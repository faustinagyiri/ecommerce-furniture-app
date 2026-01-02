import "./Header.css";

const Header = () => {
  return (
    // mounting this header component in the home page as props
    <div className="header">
      <div className="header-contents">
        <h2>Buy Your Products here</h2>
        <p>
          Choose from a diverse menu featuring a delectable array of cosmetics
          and home appliance. <br />
          Our aim is to provide you with quality cosmetic products and other
          home appliances.
        </p>
        <button>View Menu</button>
      </div>
    </div>
  );
};

export default Header;
