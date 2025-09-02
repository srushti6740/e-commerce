import React from "react";
import Product from "./Product";
import Collection from "./Collection";
import Banner from "./Banner";
import MainLayouts from "../layouts/MainLayouts";

const Home = () => {
  return (
    <MainLayouts>
      <Banner />
      <Collection />
      <Product />
    </MainLayouts>
  );
};

export default Home;
