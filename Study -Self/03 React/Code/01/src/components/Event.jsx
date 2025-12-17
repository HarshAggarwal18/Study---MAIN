import React from "react";

const Event = () => {
  const show1 = () => {
    alert("btn clickde");
  };
  const add = (a) => {
    alert(a + 100);
  };
  return (
    <div>
      <button onClick={show1}> click me sensei</button>
      <button onClick={() => add(2)}> click me sensei 2</button>
    </div>
  );
};

export default Event;
