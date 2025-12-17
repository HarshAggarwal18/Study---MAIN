import React from "react";
// import UseEffect  from "./UseEffect";
import { useEffect, useState } from "react";
const ApiCall = () => {
  const [apiData, setApiData] = useState([]);

  useEffect(() => {
    const fecthDataFromApi = async () => {
      const api = await fetch("https://jsonplaceholder.typicode.com/todos");
      const data = await api.json();

      setApiData(data);
      console.log("my data = ", data);
    };
    fecthDataFromApi();
  }, []);

  return (
    <div>
      <div>
        {apiData.map((data) => (
          <div
            key={data.id}
            style={{
              backgroundColor: "blue",
              border: "2px solid yellow",
              borderRadius: "10px",
              margin: "10px",
              padding: "10px",
            }}
          >
            <h4>id:{data.id}</h4>
            <h3>title:{data.title}</h3>
            <h4 style={{ color: "green" }}>
              completed :{data.completed ? <p>True</p> : <p>false</p>}
            </h4>
            <h1>==</h1>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApiCall;
