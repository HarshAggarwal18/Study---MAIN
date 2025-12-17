import React from "react";

function Person() {
  const name = "Harsh";
  const age = 21;

  const obj = { name: "jassi", age: 20, pincode: 249401 };
  return (
    <>
      <h1>Harsh</h1>
      <h2>Gaurav</h2>
      <p>{name}</p>
      <p>age = {age}</p>
      <h1>{12 * 9}</h1>

      <h2>Person data</h2>
      <p>name - {obj.name}</p>
      <p>age - {obj.age}</p>
      <p>pincode - {obj.pincode}</p>
    </>
  );
}

export default Person;
