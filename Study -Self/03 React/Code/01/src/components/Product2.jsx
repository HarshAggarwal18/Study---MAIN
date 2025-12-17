import React from "react";

const Product2 = ({ name, age, pancard, adhar }) => {
  return (
    <div>
      <h1>name : {name}</h1>
      <h1>Licence : {age > 18 ? <p> YOu can Drive </p> : <p>No Drive </p>} </h1>
      <h1>Pancard : {pancard ? <p>you can open acc</p> : <p>clsoe acc</p>}</h1>
      <h1>Adhar Avilabel : {adhar && <p>Yes adhar is Avilabel✅</p>}</h1>
    </div>
  );
};

export default Product2;
