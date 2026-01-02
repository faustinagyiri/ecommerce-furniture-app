/* eslint-disable no-unused-vars */
import "./Home.css";
import Header from "../../Components/Header/Header";
import ExploreMenu from "../../Components/ExploreMenu/ExploreMenu";
import FoodDisplay from "../../Components/FoodDisplay/FoodDisplay";
import React, { useState } from "react";
import AppDownload from "../../Components/AppDownload/AppDownload";

const Home = () => {
  // Category has being set to "All" and passed as props to other components
  const [category, setCategory] = useState("All");

  return (
    <div>
      {/* header component and other components have been mounted here*/}
      <Header></Header>
      <ExploreMenu category={category} setCategory={setCategory}></ExploreMenu>
      <FoodDisplay category={category}></FoodDisplay>
      <AppDownload />
    </div>
  );
};

export default Home;
