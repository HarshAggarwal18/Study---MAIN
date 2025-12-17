import React from "react";
import moneyContext from "./MoneyContext";
import { useState } from "react";
const MoneyState = (props) => {
  const money = 1000;
  const [counter, setCounter] = useState(0);
  //   const corrution = "10%";
  return (
    <moneyContext.Provider value={{ money, counter, setCounter }}>
      {props.children}
    </moneyContext.Provider>
  );
};

export default MoneyState;
