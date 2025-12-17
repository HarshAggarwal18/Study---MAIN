import React from "react";
// import PropTypes from "prop-types";

const FilterTry = (props) => {
  let arr = [
    { id: 1, name: "Harsh", sal: 2000 },
    { id: 2, name: "jasso", sal: 4000 },
    { id: 3, name: "gau", sal: 9000 },
  ];
  const filterData = arr.filter((data) => data.sal > 2000);
  return (
    <div>
      <h1>
        {filterData.map((data) => (
          <div key={data.id}>
            {" "}
            <h1>name : {data.name}</h1>
            <h1>sal : {data.sal}</h1>
          </div>
        ))}
      </h1>
    </div>
  );
};

// TryMap.propTypes = {};

export default FilterTry;
