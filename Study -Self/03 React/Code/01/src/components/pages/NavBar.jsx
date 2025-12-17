import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./NavBar.css";
import { useState } from "react";
const NavBar = () => {
  const [isLogin, setIsLogin] = useState(false);

  const navigate = useNavigate();

  const login = () => {
    setIsLogin(true);
    navigate("/DashBoard");
  };

  const logout = () => {
    setIsLogin(false);
    navigate("/");
  };

  return (
    <div className="NavBar">
      <div className="left">
        <Link to={"/"} className="navBarLinks">
          {" "}
          Home{" "}
        </Link>
      </div>
      <div className="right">
        {isLogin && (
          <>
            <Link to={"/courses"} className="navBarLinks">
              courses
            </Link>
            <Link to={"/Profile"} className="navBarLinks">
              Profile
            </Link>
            <Link to={"/DashBoard"} className="navBarLinks">
              DashBoard
            </Link>
            <button
              onClick={logout}
              style={{
                backgroundColor: "grey",
                fontWeight: "bold ",
                color: "white",
              }}
              className="navBarLinks"
            >
              Logout
            </button>
          </>
        )}

        {!isLogin && (
          <>
            <Link to={"/about"} className="navBarLinks">
              about
            </Link>
            <Link to={"/Team"} className="navBarLinks">
              Team
            </Link>
            <Link to={"/contact"} className="navBarLinks">
              contact
            </Link>

            {/* login logout */}
            <button
              onClick={login}
              style={{
                backgroundColor: "grey",
                fontWeight: "bold ",
                color: "white",
              }}
              className="navBarLinks"
            >
              Login
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default NavBar;
