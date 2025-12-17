const querystring = require("querystring");

const submitResponse = (req, res) => {
  const arr = [];
  req.on("data", (chunks) => {
    arr.push(chunks);
  });
  req.on("end", () => {
    const data = Buffer.concat(arr);
    console.log(data.toString());
    const redabelAns = querystring.parse(data.toString());
    console.log(redabelAns);
    res.writeHead(200, { "Content-type": "text/html" });
    res.write(`<h1> Form Submitted </h1>
        <h2>Name : ${redabelAns.username}</h2>
        <h2>age : ${redabelAns.age}</h2>
        `);

    res.end("Form Submitted");
  });
};

module.exports = submitResponse;
