import { useCallback, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./components/Header";
import Collection from "./Pages/Collection";
import Product from "./Pages/Product";
import ProductDetails from "./Pages/ProductDetails";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Signin from "./Pages/Signin";
import Signup from "./Pages/Signup";
import Cart from "./Pages/Cart";
import MainLayouts from "./layouts/MainLayouts";
import Store from "./Pages/Store";

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/products"
            element={
              <MainLayouts>
                <Product />
              </MainLayouts>
            }
          />
          <Route
            path="/product-details"
            element={
              <MainLayouts>
                <ProductDetails />
              </MainLayouts>
            }
          />
          <Route
            path="/sign-in"
            element={
              <MainLayouts>
                <Signin />
              </MainLayouts>
            }
          />
          <Route
            path="/sign-up"
            element={
              <MainLayouts>
                <Signup />
              </MainLayouts>
            }
          />
          <Route
            path="/cart"
            element={
              <MainLayouts>
                <Cart />
              </MainLayouts>
            }
          />
          <Route path="/store" element={
              <MainLayouts>
                <Store />
              </MainLayouts>
            }  />
        </Routes>
      </Router>
    </>
  );
}

export default App;
