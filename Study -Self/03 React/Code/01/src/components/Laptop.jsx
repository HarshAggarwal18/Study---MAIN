import React from "react";
import "./Laptop.css";
const Laptop = ({ Brand, model, price }) => {
  //   const obj = {
  //     backgroundColor: "blue",
  //     color: "yellow",
  //     padding: "33px",
  //     margin: "40px",
  //     borderRadius: "20px",
  //     border: "2px solid red",
  //   };
  return (
    <div
      //   style={{
      //     backgroundColor: "grey",
      //     padding: "16px",
      //     margin: "40px",
      //     borderRadius: "20px",
      //     border: "2px solid yellow",
      //   }}
      //   style={obj}
      className="lap"
    >
      <h2>Brnad : {Brand}</h2>
      <h2>price : {price}</h2>
      <h2>model : {model}</h2>
    </div>
  );
};

export default Laptop;
