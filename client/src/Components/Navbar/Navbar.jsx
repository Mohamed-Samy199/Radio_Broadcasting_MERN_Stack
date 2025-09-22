import React, { Fragment, useContext } from "react";
import { NavLink } from "react-router-dom";
import logo from "../Assets/logo.ico";
import "./Navbar.modules.scss";
import { AuthContext } from "../../Context/auth";
import { AzkarContext } from "../../Context/azkar";


const Navbar = () => {
  const { userData, logout } = useContext(AuthContext);
  const { gregorianDate, hijriDate } = useContext(AzkarContext);




  return (
    <nav className="navbar-app">

      <div className="container-fluid">
        <div className="row">
          <div className="col-md-6">
            <div className="logo pt-2 d-flex align-items-center gap-4">
              <NavLink className="nav-link d-flex align-items-center" to="/">
                <img src={logo} alt="logo" style={{ width: "60px" }} />
                <h2 style={{ marginBottom: "1.5rem", fontSize: "2rem" }}>
                  فوج تامين المجري الملاحي
                </h2>
              </NavLink>
              <p>
                <strong>الميلادي:</strong> {gregorianDate}
              </p>
            </div>
          </div>
          <div className="col-md-6 align-content-center">
            <div className="nab-items d-flex gap-5 justify-content-end">
              <p>
                <strong>الهجري:</strong> {hijriDate}
              </p>
              {userData ? (
                <Fragment>
                  <NavLink className="nav-link fw-bolder" to="/">
                    مرحباً، {userData?.userName}
                  </NavLink>
                  <NavLink className="nav-link fw-bolder" onClick={logout} to="/login">
                    تسجيل خروج
                  </NavLink>
                </Fragment>
              ) : (
                <Fragment>
                  <NavLink className="nav-link fw-bolder" to="/register">
                    انشاء مستخدم
                  </NavLink>
                  <NavLink className="nav-link fw-bolder" to="/login">
                    تسجيل دخول
                  </NavLink>
                </Fragment>
              )}
            </div>
          </div>
        </div>
      </div>


    </nav>
  );
};

export default Navbar;

