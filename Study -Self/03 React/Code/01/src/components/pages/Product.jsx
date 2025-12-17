import React from "react";
import { Link } from "react-router-dom";

const Product = () => {
  const arr = [
    {
      id: "MERN001",
      course_name: "Mern Stack",
      Duration: "2-yrs",
      price: 10000,
    },
    {
      id: "Java002",
      course_name: "Java full Stack",
      Duration: "3-yrs",
      price: 10002,
    },
    {
      id: "Py002",
      course_name: "py full Stack",
      Duration: "4-yrs",
      price: 10002,
    },
    {
      id: "xx003",
      course_name: "full Stack",
      Duration: "5-yrs",
      price: 10005,
    },
  ];
  return (
    <div>
      {arr.map((data) => (
        <div key={data.id}>
          <li>
            {/* <Link to={`/courses/${data.id}/${data.Duration}`}> */}
            <Link
              to={`/courses/${data.id}`}
              style={{ textDecoration: "none", color: "white" }}
            >
              {data.course_name}
            </Link>
          </li>
        </div>
      ))}
    </div>
  );
};

export default Product;
