/* eslint-disable no-undef */
// eslint-disable-next-line no-unused-vars
import React, { useContext } from "react";
import "./FoodDisplay.css";
import { StoreContext } from "../../context/StoreContext";
import FoodItem from "../FoodItem/FoodItem";

const FoodDisplay = () => {
  const { food_list } = useContext(StoreContext);

  return (
    <div className="food-display" id="food-display">
      <h2>All kinds of Items available here!</h2>
      <div className="food-display-list">
        {/* mapping through the food item */}
        {food_list.map((item) => {
          // in this map method i will pass an arrow function and pass the parameter item and index
          // and use the return statement  to return one component that will take the food data and display it in the cart
          // i"m iterating though the array in the food item

          // if (category === "All" || category === item.category)
          return (
            <FoodItem
              key={item._id}
              id={item._id}
              name={item.name}
              description={item.description}
              Price={item.price}
              image={item.image}
            ></FoodItem>
          );
        })}
      </div>
    </div>
  );
};

export default FoodDisplay;
