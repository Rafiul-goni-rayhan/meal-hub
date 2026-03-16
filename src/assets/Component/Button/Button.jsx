import React from 'react'

const Button = ({bgColour,text}) => {
  return (
    <button style={{backgroundColor:bgColour}} > {text}</button>
  )
}

export default Button