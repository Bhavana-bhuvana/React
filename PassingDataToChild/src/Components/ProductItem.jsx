import React from 'react'
import ProductDetails from './ProductDetails'


const ProductItem = ( {Product}) => {
  // this destructuring   key or name should be same as the key we send in shop or parent component
  // or dp destructuring in arguments only 
// let {Product}=props 
  return (
    <div>
      <h1>Displaying products</h1>
      
    <ProductDetails
    deepname={Product.name}
    deepprice={Product.price}
    deepdesc={Product.description}
    />
    </div>
  )
}

export default ProductItem