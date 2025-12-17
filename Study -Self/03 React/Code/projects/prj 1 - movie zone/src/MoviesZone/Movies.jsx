import React, { useState } from "react";
import { movies } from "./data";
const Movies = () => {
  const [movieList, setMovieList] = useState(movies);

  const filterByCat = (cat) => {
    setMovieList(movies.filter((data) => data.category == cat));
  };
  return (
    <>
      {/* btns */}
      <div className="my-3 " style={{ width: "770px", margin: "auto" }}>
        <button
          type="button"
          onClick={() => filterByCat("Action")}
          className="btn btn-outline-primary mx-3"
        >
          All
        </button>
        <button
          type="button"
          onClick={() => filterByCat("Action")}
          className="btn btn-outline-danger mx-3"
        >
          Action
        </button>
        <button
          type="button"
          onClick={() => filterByCat("Thriller")}
          className="btn btn-outline-success mx-3"
        >
          Thriller
        </button>
        <button
          type="button"
          onClick={() => filterByCat("Animation")}
          className="btn btn-outline-secondary mx-3"
        >
          Animation
        </button>
        <button
          type="button"
          onClick={() => filterByCat("Horror")}
          className="btn btn-outline-warning mx-3"
        >
          Horror
        </button>
        <button
          type="button"
          onClick={() => filterByCat("Drama")}
          className="btn btn-outline-info mx-3"
        >
          Drama
        </button>
        <button
          type="button"
          onClick={() => filterByCat("Sci-Fi")}
          className="btn btn-outline-light mx-3"
        >
          Sci-Fi
        </button>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          flexWrap: "wrap",
          gap: "2rem",
          width: "1500px",
          // backgroundColor: "yellow",
          margin: "auto",
        }}
      >
        {movieList.map((data) => (
          <div
            key={data.id}
            style={{
              maxWidth: "250px",
              height: "300px",
              width: "310px",
              position: "relative",
              margin: "28px",
            }}
          >
            <div style={{ padding: "10px" }} className="img_effect">
              <img
                src={data.poster_path}
                alt=""
                style={{
                  width: "200px",
                  borderRadius: "20px",
                  border: "1px solid yellow",
                }}
              />
            </div>
            <h5>{data.title}</h5>
            <p>{data.release_date}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Movies;
