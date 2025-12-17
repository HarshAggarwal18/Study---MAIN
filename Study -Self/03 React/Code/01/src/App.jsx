import React from "react";
import Person from "./Person";
import Products from "./components/Products";
import Product2 from "./components/Product2";
import Laptop from "./components/Laptop";
import Event from "./components/Event";
import Counter from "./components/counter";
import TryMap from "./components/TryMap";
import FilterTry from "./components/FilterTry";
import UseEffect from "./components/UseEffect";
import ApiCall from "./components/ApiCall";
import FormHandeling from "./components/FormHandeling";
import MultipleFormData from "./components/MultipleFormData";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom"; // <-------------
import Home from "./components/pages/Home";
import About from "./components/pages/About";
import Contact from "./components/pages/Contact";
import Product from "./components/pages/Product";
import Team from "./components/pages/Team";
import CourseDetail from "./components/pages/CourseDetail";
import NavBar from "./components/pages/NavBar";
import DashBord from "./components/pages/DashBord";
import DashBoard from "./components/pages/DashBord";
import Profile from "./components/pages/Profile";
import DistrictGov from "./assets/Gov/DistrictGov";
const App = () => {
  return (
    // <>
    // // <>
    // //   {/* <Person /> */}
    // //   <Products />
    // //   <p>-----</p>
    // //   <Products name="Galaxy s24" brand="Samsung" price={150000} />
    // //   <p>-----</p>
    // //   <Products name="iphone 16" brand="Apple" price={50000} />
    // // </>

    // // <>
    // //   <Product2 name="Harsh" age={19} />
    // //   <p>======</p>
    // //   <Product2 name="Harsh" age={19} pancard={true} />
    // //   <p>======</p>
    // //   <Product2 name="Harsh" age={19} pancard={true} adhar={true} />
    // // </>

    // // <>
    // //   <Laptop Brand="Samsung" model="Notebook" price={10000} />
    // //   <Laptop Brand="Apple" model="Macbook" price={23000} />
    // //   <Laptop Brand="HP" model="Omen" price={225000} />
    // // </>

    // // <>
    // //   <Event />
    // // </>

    // // <>
    // //   <Counter />
    // // </>
    // // <>
    // //   <TryMap></TryMap>
    // // </>
    // // <>
    // //   <FilterTry />
    // // </>
    // // <>
    // //   <UseEffect />
    // // </>
    // // <>
    // //   <ApiCall />
    // // </>

    // // <>
    // //   <FormHandeling />
    // // </>
    // // <>
    // //   <MultipleFormData />
    // // </>
    // </>
    <>
      <Router>
        <NavBar />
        <Routes>
          <Route>
            <Route path="/" element={<Home />} />
            <Route path="/About" element={<About />} />
            <Route path="/Team" element={<Team />} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/courses" element={<Product />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            {/* <Route path="/courses/:id/:Duration" element={<CourseDetail />} /> */}
            <Route path="/DashBoard" element={<DashBord />} />
            <Route path="/Profile" element={<Profile />} />
            <Route path="/gov" element={<DistrictGov />} />
          </Route>
        </Routes>
      </Router>
    </>
  );
};

export default App;
