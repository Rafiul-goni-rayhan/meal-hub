import React, { use, useState } from "react";
import { ToastContainer, toast } from 'react-toastify';
import Singlefood from "../singleFood/Singlefood";
import "./FoodSection.css";
import Cart from "../Cart/Cart";
const FoodSection = ({ foodDataRes }) => {
  const data = use(foodDataRes);
  const foods = data.meals;
  // console.log(data.meals);

  const [cart, setCart] = useState([]);


  const addToCart=(foodData)=>{

    // const cartData=cart.push(foodData);
    setCart([...cart,foodData])
  }

  const handleCart=()=>{
    // console.log("uncartall");
    setCart([])
   toast("cart deleted!");
  }

  return (
    <div className="food-container-parent">
      <div className="food-container">
        {foods.map((food) => (
          <Singlefood  food={food} addToCart={addToCart}></Singlefood>
        ))}
      </div>
      <div className="cart-card">
        <h1>Cart: </h1>
        <Cart cart={cart}></Cart>

        <button onClick={handleCart}>uncard all</button>
      </div>
      <ToastContainer />
    </div>
  );
};

export default FoodSection;
