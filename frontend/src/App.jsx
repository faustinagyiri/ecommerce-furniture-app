import Navbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import { Route, Routes } from "react-router-dom";
import Cart from "./Pages/Cart/Cart";
import Footer from "./Components/Footer/Footer";
import { useState } from "react";
import LoggingPopup from "./Components/LoginPopup/LoginPopup";
import PlaceOrder from "./Pages/PlaceOrder/PlaceOrder";

const App = () => {
  const [showLogin, setShowLogin] = useState();
  return (
    // this section contains the login and sign in button
    <>
      {/* if showlogin is true, display component but if false, return fragment */}
      {showLogin ? <LoggingPopup setShowLogin={setShowLogin} /> : <></>}
      <div className="app">
        <Navbar setShowLogin={setShowLogin}></Navbar>
        {/* creating a route tag and inside, creating multiple pages and mounting all in the navbar components */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/order" element={<PlaceOrder />} />
        </Routes>
        <PlaceOrder />
      </div>
      <Footer setShowLogin={setShowLogin} />
    </>
  );
};

export default App;
