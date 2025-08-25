import React from "react";
import Navbar from "./Navbar";
import { Link } from "react-router";
import "../App.css";
import Welcome from "../assets/hello.png";

const Dashboard = () => {
  return (
    <>
      <Navbar />

      <div className="container-fluid mt-3">
        <div className="row">
          <div
            className="sider col-md-2"
            style={{
              backgroundColor: "#f8f9fa",
              padding: "20px",
              height: "88vh",
              boxShadow: "2px 0 5px rgba(0,0,0,0.1)",

            }}
          >
            <div className="quickLinks">
              <h5 className="fw-bolder text-decoration-underline">Quick Links</h5>
              <ul>
                <li className="list-unstyled">
                  <Link
                    to="/converter"
                    style={{ color: "black", textDecoration: "none" }}
                  >
                    Currency Conversion
                  </Link>
                </li>
                <li className="list-unstyled">
                  <Link
                    to="/investment"
                    style={{ color: "black", textDecoration: "none" }}
                  >
                    Investment Quote
                  </Link>
                </li>
                <li className="list-unstyled">
                  <Link
                    to="#"
                    style={{ color: "black", textDecoration: "none" }}
                  >
                    Generate Report
                  </Link>
                </li>
                <li className="list-unstyled">
                  <Link
                    to="#"
                    style={{ color: "black", textDecoration: "none" }}
                  >
                    Portfolio
                  </Link>
                </li>
              </ul>
            </div>

            <div className="recentQuotes">
              <h5 className="fw-bolder text-decoration-underline">Recent Quotes</h5>
              <ul>
                <li className="list-unstyled">
                  <Link
                    to="/converter"
                    style={{ color: "black", textDecoration: "none" }}
                  >
                    Currency Conversion (USD to EURO)
                  </Link>
                </li>
                <li className="list-unstyled">
                  <Link
                    to="#"
                    style={{ color: "black", textDecoration: "none" }}
                  >
                    5 years Saving Plan
                  </Link>
                </li>
                <li className="list-unstyled">
                  <Link
                    to="#"
                    style={{ color: "black", textDecoration: "none" }}
                  >
                    Retirement Portfolio
                  </Link>
                </li>
              </ul>
            </div>

            <div className="notifications">
              <h5 className="fw-bolder text-decoration-underline">Notification</h5>
              <ul>
                <li className="list-unstyled">
                  <Link
                    to="#"
                    style={{ color: "black", textDecoration: "none" }}
                  >
                    Quotes Expiring
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mainDashboard col-md-10">
            <div
              className="welcome d-flex justify-content-between align-items-center"
              style={{
                backgroundColor: "#ADD6FF",
                padding: "20px 40px",
                borderRadius: "8px",
                boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                height: "200px",
                overflow: "hidden",
                position: "relative",
              }}
            >
              <h2
                className="fw-bolder m-0"
                style={{ color: "#1E3A5F", fontSize: "44px" }}
              >
                Welcome User,
              </h2>
              <img
                src={Welcome}
                alt="Welcome"
                className="img-fluid"
                style={{
                  height: "150%",
                  objectFit: "cover",
                  position: "absolute",
                  right: "20px",
                  top: 0,
                }}
              />
            </div>

            <div className="container-fluid">
              <div className="row">
                <div
                  className="main col-md-6 mt-3"
                  style={{
                    backgroundColor: "#ADD6FF",
                    padding: "20px",
                    borderRadius: "8px",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                  }}
                >
                  <h5 className="fw-bolder text-center text-decoration-underline">Your Stats</h5>
                  <div className="mainStats d-flex justify-content-evenly">
                    <div className="yourStats">
                      <div
                        className="circle mt-3"
                        style={{
                          backgroundColor: "white",
                          borderRadius: "50%",
                          width: "300px",
                          height: "300px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <p>Pie Chart</p>
                      </div>
                    </div>
                    <div className="otherStats">
                      <div
                        className="indicators mt-5"
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          marginTop: "20px",
                          backgroundColor: "white",
                          width: "150px",
                          height: "50px",
                        }}
                      >
                        <p>Indicators</p>
                      </div>
                      <div className="history mt-4">
                        <h6>Investment History</h6>
                        <ul>
                          <li>Investment 1</li>
                          <li>Investment 2</li>
                          <li>Investment 3</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="marketStatus col-md-6 mt-5">
                  <h5 className="fw-bolder text-center text-decoration-underline">Market Status</h5>
                  <div className="marketBox mt-3" style={{
                    backgroundColor: "#ADD6FF",
                    borderRadius: "8px",
                    padding: "20px",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "250px",
                  }}>
                    <p>Market Bar Graph</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
