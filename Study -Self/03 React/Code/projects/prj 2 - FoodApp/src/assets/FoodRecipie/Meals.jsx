import React, { useState } from "react";
import { useEffect } from "react";
const Meals = () => {
  const [mealData, setMealData] = useState([]);
  const [area, setArea] = useState("indian");
  const [inputData, setInputData] = useState("");
  useEffect(() => {
    const fetchDataFromApi = async () => {
      const api = await fetch(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
      );
      const data = await api.json();

      setMealData(data.meals);
      // console.log(data);
    };
    fetchDataFromApi();
  }, [area]);

  const submitHandler = async (e) => {
    e.preventDefault();
    const api = await fetch(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${inputData}`
    );
    const data = await api.json();
    //meals m he set ho rha h
    setMealData(data.meals);
    setInputData("");
    console.log(data.meals);
  };
  return (
    <>
      {/* btns */}
      <div className="my-3 " style={{ width: "770px", margin: "auto" }}>
        <button
          type="button"
          onClick={() => setArea("indian")}
          className="btn btn-outline-primary mx-3"
        >
          Indian
        </button>
        <button
          type="button"
          onClick={() => setArea("Canadian")}
          className="btn btn-outline-danger mx-3"
        >
          Canadian
        </button>
        <button
          type="button"
          onClick={() => setArea("American")}
          className="btn btn-outline-success mx-3"
        >
          American
        </button>
        <button
          type="button"
          onClick={() => setArea("Thai")}
          className="btn btn-outline-secondary mx-3"
        >
          Thai
        </button>
        <button
          type="button"
          onClick={() => setArea("British")}
          className="btn btn-outline-warning mx-3"
        >
          British
        </button>
        <button
          type="button"
          onClick={() => setArea("russian")}
          className="btn btn-outline-info mx-3"
        >
          Russian
        </button>
      </div>
      <form className="mx-auto my-3 text-center" onSubmit={submitHandler}>
        <input
          onChange={(e) => setInputData(e.target.value)}
          type="text"
          style={{ backgroundColor: "none", color: "red" }}
        />
      </form>
      <div
        style={{
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {mealData.map((data) => (
          <div key={data.idMeal}>
            <div>
              <img
                src={data.strMealThumb}
                alt=""
                style={{
                  width: "200px",
                  border: "2px solid red ",
                  borderRadius: "10px",
                }}
              />
            </div>
            <h3>{data.strMeal}</h3>
          </div>
        ))}
      </div>
    </>
  );
};

export default Meals;
