import React from "react";
import { useState } from "react";

const FormHandeling = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const handelSubmit = (e) => {
    e.preventDefault();
    alert("Eneter data" + name + " " + pass + " " + email);
    setName("");
    setEmail("");
    setPass("");
  };

  return (
    <div>
      <form onSubmit={handelSubmit}>
        <label htmlFor="name">Name :</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          id="name"
        />{" "}
        <br />
        <label htmlFor="Email">Email : </label>
        <input
          type="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          id="Email"
        />{" "}
        <br />
        <label htmlFor="Pass">Pass : </label>
        <input
          value={pass}
          onChange={(e) => setPass(e.target.value)}
          id="pass"
          type="password"
        />{" "}
        <br />
        <button>click me</button>
      </form>
      <h4>{name}</h4>
      <h4>{email}</h4>
      <h4>{pass}</h4>
    </div>
  );
};

export default FormHandeling;
