import React, { useEffect, useState } from "react";

const UseEffect = () => {
  const [counter, setCounter] = useState(0);
  useEffect(() => {
    document.title = counter;
    console.log("Use effeect is running");
  }, [counter]);
  return (
    <div>
      <h1>{counter}</h1>
      <button
        onClick={() => {
          setCounter(counter + 1);
        }}
      >
        click me!!
      </button>
      <button
        onClick={() => {
          setCounter(counter - 1);
        }}
      >
        click me!! --
      </button>
    </div>
  );
};

export default UseEffect;
