import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
  const navigator = useNavigate();

  const gotToHome = () => {
    navigator("/");
  };
  const gotBack = () => {
    navigator(-1);
  };
  return (
    <div>
      <button onClick={gotToHome}> gotToHome </button>
      <button onClick={gotBack}> gotBack</button>
    </div>
  );
};

export default About;
