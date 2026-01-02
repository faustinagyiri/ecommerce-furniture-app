/* eslint-disable react/prop-types */
// eslint-disable-next-line no-unused-vars
import React from "react";
import "./ExploreMenu.css";

import { menu_list } from "../../assets/assets";

// this UseState is being rendered in the home component.
const ExploreMenu = ({ category, setCategory }) => {
  return (
    // this section contains products images
    

    <div className="explore-menu" id="explore-menu">
      <h2>Explore our items</h2>
      <p className="explore-menu-text">
        Welcome to P Zet Collections, your one-stop shop for premium products
        for both men and women. <br /> From fashion and beauty to accessories
        and gadgets, we offer top-quality items at unbeatable prices. Shop with
        us for style, convenience, <br /> and everything you need, all in one
        place!
      </p>

      {/* looping through all the menu-list item and giving it an active classname when a product is being clicked*/}
      <div className="explore-menu-list">
        {menu_list.map((item, index) => {
          return (
            <div
              key={index}
              onClick={() =>
                setCategory((prev) =>
                  prev === item.menu_name ? "All" : item.menu_name
                )
              }
              className="explore-menu-list-item"
            >
              <img
                className={category === item.menu_name ? "active" : ""}
                src={item.menu_image}
                alt=""
              />
              <p>{item.menu_name}</p>
            </div>
          );
        })}
      </div>
      <hr />
    </div>
  );
};
export default ExploreMenu;
