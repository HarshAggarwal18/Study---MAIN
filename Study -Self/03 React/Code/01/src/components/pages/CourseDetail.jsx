import React from "react";
import { useParams, Link, useLocation } from "react-router-dom";

const CourseDetail = () => {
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
  console.log(useLocation());
  // const { id, Duration } = useParams();
  const { id } = useParams();
  const loc = useLocation();
  // console.log(useParams());
  const course_detail = arr.filter((data) => (data.id = id));
  return (
    <div>
      {/* <h1>{id}</h1> */}
      {/* <h1>{Duration}</h1> */}
      <h1>{course_detail[0].id}</h1>
      <h4>{course_detail[0].course_name}</h4>
      {loc.pathname != "/courses/Py002" && (
        <>
          <h4>{course_detail[0].Duration}</h4>
          <h4>{course_detail[0].price}</h4>
        </>
      )}
      <button>
        {" "}
        <Link to={"/courses"} style={{ textDecoration: "none" }}>
          get back{" "}
        </Link>
      </button>
    </div>
  );
};

export default CourseDetail;
