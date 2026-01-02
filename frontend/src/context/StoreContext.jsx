/* eslint-disable react/prop-types */
import "./storeContext.css";

import { createContext, useState } from "react";
import { food_list } from "../assets/assets";

// importing createContext from react and using it to create a new context object and have named it "StoreContext"
// eslint-disable-next-line react-refresh/only-export-components
export const StoreContext = createContext(null);
// cartItems is being set inside the StoreContextProvider
const StoreContextProvider = (props) => {
  const [cartItems, setCartItems] = useState({});

  // if user is adding product first time in the cart
  const addToCart = (itemId) => {
    // console.log(`cartItems[${itemId}]: ${cartItems[itemId]}`);
    if (cartItems[itemId] === undefined) {
      // console.log(
      //   `item with the id ${itemId} does not exists, therefore creating a new entry for it`
      // );
      // console.log(`prev: ${JSON.stringify(cartItems)}`);
      setCartItems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      // console.log(
      //   `item with the id ${itemId} exists, therefore adding 1 to it's quantity`
      // );
      setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const removeFromCart = (itemId) => {
    setCartItems((prev) => ({ ...prev, [itemId]: prev[itemId] - 1 }));
  };
  //cartItem passed into the dependency array; saying if the cartItem is updated, then log into the carItem state
  // useEffect(() => {
  //   console.log(cartItems);
  // }, [cartItems]);

  // logic to calculate total amount in cart component

  const getTotalCartAmount = () => {
    let totalAmount = 0;
    // using for loop to iterate through the cartItem and provide the items one by one and the item is the key value of the cartItem
    for (const item in cartItems) {
      // this code will execute only if the cartItem is greater than 0
      if (cartItems[item] > 0) {
        // if product._id is matching with the item that's the key value of the cartItem, then the product is available in the cart,
        let itemInfo = food_list.find((product) => product._id === item);

        // total amount equals the itemInfo multiplied by the cartItems[item]
        totalAmount += itemInfo.price * cartItems[item];
      }
    }
    return totalAmount;
  };

  const contextValue = {
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    getTotalCartAmount,
  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};
export default StoreContextProvider;

// the 3 dots in an array spreads all the items in the array

// const boyNames = ["Devin", "Marvin", "Dre"];
// const girlNames = ["Pearl", "Diamond", "Cleopatra"];

// const allNames = [...boyNames, ...girlNames];

// const a = { foo: "twinkle", hello: "world" };
// const b = { foo: "bar", yosemite: "dru" };

// const c = { ...a, ...b };

// {foo: 'bar', hello: 'world', yosemite: 'dru'}

// {'1': 2, '7': 0, '3': 1, '11': 6}
