import React from "react";
import "../App.css";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg w-100" style={{ backgroundColor: "#1E3A5F"}}>
      <div className="container-fluid">
        <a className="navbar-brand" href="#" style={{ color: "#FFFFFF", fontWeight: "bold", fontSize: "1.5rem" }}>
          Finance Forge
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse nav-links" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <Link className="nav-link active" aria-current="page" to="/dashboard" style={{ color: "#FFFFFF" }}>
                Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/converter" style={{ color: "#FFFFFF" }}>
                Converter
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/investment" style={{ color: "#FFFFFF" }}>
                Investment
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/reports" style={{ color: "#FFFFFF" }}>
                Reports
              </Link>
            </li>
            <li className="nav-item">
                <Link to="/quotes" className="nav-link" style={{ color: "#FFFFFF" }}>
                  Quotes
                </Link>
            </li>
          </ul>
          <div className="d-flex align-items-center gap-3">
            <div
              className="user-pic"
              style={{
                borderRadius: "50%",
                width: "30px",
                height: "30px",
                backgroundColor: "#0077B6",
                display: "inline-block",
              }}
            ></div>
            <div>
              <span className="username" style={{ color: "#FFFFFF" }}>John Doe</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;