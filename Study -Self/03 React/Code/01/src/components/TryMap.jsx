import React from "react";
// import PropTypes from "prop-types";

const TryMap = (props) => {
  let arr = [
    { id: 1, name: "Harsh", sal: 2000 },
    { id: 2, name: "jasso", sal: 4000 },
  ];
  return (
    <div>
      {arr.map((data) => (
        <div key={data.id}>
          <h1>name : {data.name}</h1>
          <h2>sal : {data.sal}</h2>
        </div>
      ))}
    </div>
  );
};

// TryMap.propTypes = {};

export default TryMap;
