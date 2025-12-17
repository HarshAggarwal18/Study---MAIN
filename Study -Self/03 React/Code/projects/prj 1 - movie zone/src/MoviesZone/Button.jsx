import React from "react";

const Button = () => {
  return (
    <div className="my-3 " style={{ width: "770px", margin: "auto" }}>
      <button type="button" className="btn btn-outline-primary mx-3">
        All
      </button>
      <button type="button" className="btn btn-outline-danger mx-3">
        Action
      </button>
      <button type="button" className="btn btn-outline-success mx-3">
        Thrilled
      </button>
      <button type="button" className="btn btn-outline-secondary mx-3">
        Animation
      </button>
      <button type="button" className="btn btn-outline-warning mx-3">
        Horror
      </button>
      <button type="button" className="btn btn-outline-info mx-3">
        Drama
      </button>
      <button type="button" className="btn btn-outline-light mx-3">
        Sc-Fi
      </button>
    </div>
  );
};

export default Button;
