import React from "react";
import { useState } from "react";
const MultipleFormData = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    pass: "",
  });
  const onChnageHandler = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };
  const handelSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
    setFormData({
      name: "",
      email: "",
      pass: "",
    });
  };
  return (
    <div>
      <div>
        <form onSubmit={handelSubmit}>
          <label htmlFor="name">Name :</label>
          <input
            type="text"
            name="name"
            id="name"
            onChange={onChnageHandler}
          />{" "}
          <br />
          <label htmlFor="Email">Email : </label>
          <input
            type="email"
            name="email"
            id="email"
            onChange={onChnageHandler}
          />{" "}
          <br />
          <label htmlFor="Pass">Pass : </label>
          <input
            type="password"
            name="pass"
            id="pass"
            onChange={onChnageHandler}
          />{" "}
          <br />
          <button>click me</button>
        </form>
      </div>
      <h1>{formData.name}</h1>
      <h1>{formData.email}</h1>
      <h1>{formData.pass}</h1>
    </div>
  );
};

export default MultipleFormData;
