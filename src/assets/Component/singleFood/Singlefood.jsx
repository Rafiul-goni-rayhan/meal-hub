import React from 'react'
import "./Singlefood.css"
const Singlefood = ({food,addToCart}) => {
    // console.log(food);
  return (
    <div className='card'>
        <img src={food.strMealThumb} alt="" />
        <h1>{food.strMeal}</h1>

        <button onClick={()=>addToCart(food)}>Add to card</button>
    </div>
  )
}

export default Singlefood