/* eslint-disable no-undef */

/* eslint-disable react/prop-types */
import { useContext } from "react";
import { assets } from "../../assets/assets";
import "./FoodItem.css";
import { StoreContext } from "../../context/StoreContext";

const FoodItem = ({ id, name, Price, description, image }) => {
  // const [itemCount, setItemCount] = useState(0);

  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  // this section is about adding and increasing item
  return (
    //
    <div className="food-item">
      <div className="food-item-img-container">
        <img className="food-item-image" src={image} alt="" />

        {/* changed "onClick={() => setItemCount((prev) => prev + 1)} in the itemCount, to onClick={() => addToCart(id)}
          because the logic has being passed to the addToCart function and has being passed as props to this component
        " */}
        {!cartItems[id] ? (
          <img
            className="add"
            onClick={() => addToCart(id)}
            src={assets.plus_icon}
            alt=""
          />
        ) : (
          <div className="food-item-counter">
            <img
              onClick={() => removeFromCart(id)}
              src={assets.removed_icon_red}
              alt=""
            />
            <p>{cartItems[id]}</p>
            <img
              onClick={() => addToCart(id)}
              src={assets.add_icon_green}
              alt=""
            />
          </div>
        )}
      </div>

      <div className="food-item-info">
        <div className="food-item-name-rating">
          <p>{name}</p>
          {/* <img src={assets.add_icon_white} alt="" /> */}
          {/* <img src={} alt="" /> */}
          <p className="food-item-desc">{description}</p>
          <p className="food-item-price">${Price}</p>
        </div>
      </div>
    </div>
  );
};

export default FoodItem;
