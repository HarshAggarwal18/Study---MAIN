import React from "react";

const Products = ({ name, brand, price }) => {
  //   const obj = { name: "Galaxy s24 ", price: 150000, brand: "Samsung" };
  return (
    <div>
      <h1>name : {name}</h1>
      <h1>brand : {brand}</h1>
      <h1>price: {price}</h1>
    </div>
  );
};

export default Products;
