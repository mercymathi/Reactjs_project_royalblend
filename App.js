import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PageLayout from "./PAGE/PageLayout";
import PageHome from "./PAGE/PageHome";
import PageProducts from "./PAGE/PageProducts";
import PageCart from "./PAGE/PageCart";
import PageLogin from "./PAGE/PageLogin";

function App() {
  const [cartItems, setCartItems] = useState([]);

  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/login" element={<PageLogin />} />

        
        <Route
          path="/home"
          element={
            <PageLayout>
              <PageHome />
            </PageLayout>
          }
        />

        
        <Route
          path="/products"
          element={
            <PageLayout>
              <PageProducts cartItems={cartItems} setCartItems={setCartItems} />
            </PageLayout>
          }
        />

        
        <Route
          path="/cart"
          element={
            <PageLayout>
              <PageCart cartItems={cartItems} setCartItems={setCartItems} />
            </PageLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
