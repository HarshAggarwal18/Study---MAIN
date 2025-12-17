import React, { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const inc1 = () => {
    setCount(count + 1);
    // console.log(count++);
  };
  const dec1 = () => {
    setCount(count - 1);
    // console.log(count++);
  };
  return (
    <div>
      <p>{count}</p>
      <button onClick={inc1}>click me ++</button>
      <button onClick={dec1}>click me --</button>
    </div>
  );
};

export default Counter;
