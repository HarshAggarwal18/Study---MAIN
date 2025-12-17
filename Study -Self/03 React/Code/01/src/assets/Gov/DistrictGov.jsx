import React, { useContext } from "react";
import StateGov from "./StateGov";
import moneyContext from "../Context/MoneyContext";
const DistrictGov = () => {
  const data = useContext(moneyContext);
  console.log(useContext(moneyContext));
  return (
    <div>
      <StateGov />
      <h1> District gov {data.money} </h1>
      <h1> counter {data.counter} </h1>
      <button
        onClick={() => {
          data.setCounter(data.counter + 1);
        }}
      >
        click me
      </button>
    </div>
  );
};

export default DistrictGov;
