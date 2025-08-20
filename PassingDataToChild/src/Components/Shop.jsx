import React, { useState } from 'react'
import ProductItem from './ProductItem'

const Shop = () => {
    let [product, setproduct]=useState(
        {name:"iPhone7",
        price:100000,
        description:"8GB ram 126 "}
    );
  return (
    <div>
      <h1>Welcom to my shop </h1>
      
      <ProductItem Product={product}/>
    </div>
  );
};

export default Shop