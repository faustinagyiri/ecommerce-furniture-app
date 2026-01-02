/* eslint-disable no-unused-vars */
/* eslint-disable react/jsx-key */
import React, { useContext } from "react";
import "./Cart.css";
import { StoreContext } from "../../context/StoreContext";
import { useNavigate } from "react-router-dom";
import { food_list } from "../../assets/assets";

const Cart = () => {
  const { cartItems, food_list, removeFromCart, getTotalCartAmount } =
    useContext(StoreContext);
  console.log(StoreContext);

  const navigate = useNavigate();

  <div className="cart">
    {/* section to display product selected by the user, price, quantity, total */}
    <div className="cart-items">
      <div className="cart-items-title">
        <p>Items</p>
        <p>Title</p>
        <p>price</p>
        <p>Quantity</p>
        <p>Total</p>
        <p>Remove</p>
      </div>
      <br />
      <hr />
      {/* looping through the food_list items and if the items in the cart is less the 0,
        it should return everything in the div
        */}
    </div>
  </div>;

  {
    food_list.map((item, index) => {
      if (cartItems[item._id] > 0) {
        return (
          <div>
            <div className="cart-items-title cart-items-item">
              <img src={item.image} alt="" />
              <p>{item.name}</p>
              <p>${item.price}</p>
              {/* below p tag returns the quantity for this product */}
              <p>{cartItems[item._id]}</p>
              {/*below is a p tag for the total price, to get that, multiply {cartItems[item._id]*item.price} */}
              <p>${cartItems[item._id] * item.price}</p>
              <p onClick={() => removeFromCart(item._id)} className="cross">
                x
              </p>
            </div>

            <div className="cart-bottom">
              <div className="cart-total">
                <h2>Cart Totals</h2>
                <div className="cart-total-details">
                  <p>Subtotal</p>
                  <p>${getTotalCartAmount()}</p>
                </div>
                <hr />
                <div className="cart-total-details">
                  <p>Delivery fee</p>
                  <p>${2}</p>
                </div>
                <hr />
                {/* logic written in the storeContext component to calculate the total cost */}
                <div className="cart-total-details">
                  <b>Total</b>
                  <b>${getTotalCartAmount() + 2}</b>
                </div>
                {/* passing the route /order in this button tag*/}
                <button onClick={() => navigate("/order")}>
                  PROCEED TO CHECKOUT
                </button>
              </div>
            </div>

            {/* promo code section */}
            <div className="cart-promocode">
              <div>
                <p>If you have a promo code, enter it here</p>
                <div className="cart-promocode-input">
                  <input type="text" placeholder="promo code" />
                  <button>Submit</button>
                </div>
              </div>
            </div>
          </div>
        );
      }
    });
  }
};
export default Cart;
