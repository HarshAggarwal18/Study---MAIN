var obj = {
  name: "Rohit",
  age: 22,
};

const { name, age } = obj;
console.log(name);
console.log(age);

// shallow copy (its make reference of object -> change in obj will reflect in obj3)
const obj3 = obj;
console.log(obj3);
console.log(typeof obj3);

// deep copy (its make new copy of object)
const obj2 = { ...obj }; // spread operator
console.log(obj2);
console.log(typeof obj2);

// ------------------> module , global objects <------------------

// var fs = require("fs");
// fs.writeFileSync("myfile.txt", "file Created using js outside bowser");

// function fun() {
//   console.log("Hello World");
// }

// --->gloabal Object
console.log(process.platform);
console.log(process.pid);

// force FUl import of Global object
const { log } = require("console");
log("Hello World");
