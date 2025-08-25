import React, { useState } from "react";
import Navbar from "./Navbar";
import { Link } from "react-router";

const Investment = () => {
  const [activeTab, setActiveTab] = useState("Saving");
  const [initialAmount, setInitialAmount] = useState("");
  const [monthlyDeposit, setMonthlyDeposit] = useState("");
  const [duration, setDuration] = useState("");
  const [riskLevel, setRiskLevel] = useState("");
  const [projectedAmount, setProjectedAmount] = useState(null);
  const [showResults, setShowResults] = useState(false);

  const riskLevels = {
    "Low Risk": { rate: 0.03, description: "3% annual return" },
    "Medium Risk": { rate: 0.07, description: "7% annual return" },
    "High Risk": { rate: 0.12, description: "12% annual return" },
  };

  const calculateProjection = () => {
    if (!initialAmount || !monthlyDeposit || !duration || !riskLevel) {
      alert("Please fill in all fields");
      return;
    }

    const initial = parseFloat(initialAmount);
    const monthly = parseFloat(monthlyDeposit);
    const years = parseInt(duration);
    const annualRate = riskLevels[riskLevel].rate;
    const monthlyRate = annualRate / 12;

    const data = [];
    let currentAmount = initial;

    // Calculate compound interest with monthly deposits
    for (let year = 0; year <= years; year++) {
      if (year === 0) {
        data.push({
          year: year,
          amount: currentAmount,
          contributions: initial,
          interest: 0,
        });
      } else {
        // Add monthly deposits for the year and compound interest
        for (let month = 1; month <= 12; month++) {
          currentAmount = (currentAmount + monthly) * (1 + monthlyRate);
        }

        const totalContributions = initial + monthly * 12 * year;
        const totalInterest = currentAmount - totalContributions;

        data.push({
          year: year,
          amount: Math.round(currentAmount),
          contributions: Math.round(totalContributions),
          interest: Math.round(totalInterest),
        });
      }
    }

    
    setProjectedAmount(Math.round(currentAmount));
    setShowResults(true);
  };

  const saveQuote = () => {
    const quote = {
      type: activeTab,
      initialAmount,
      monthlyDeposit,
      duration,
      riskLevel,
      projectedAmount,
      date: new Date().toLocaleDateString(),
    };

    // In a real app, you'd save this to a database
    console.log("Saving quote:", quote);
    alert("Quote saved successfully!");
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <>
      <Navbar />

      <div className="container-fluid">
        <div className="row">
          <div
            className="sider col-md-2 m-3"
            style={{
              backgroundColor: "#f8f9fa",
              padding: "20px",
              height: "88vh",
              boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
            }}
          >
            <div className="quickLinks">
              <h5 className="fw-bolder text-decoration-underline">
                Quick Links
              </h5>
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
              <h5 className="fw-bolder text-decoration-underline">
                Recent Quotes
              </h5>
              <ul>
                <li className="list-unstyled">
                  <Link
                    to="#"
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
              <h5 className="fw-bolder text-decoration-underline">
                Notification
              </h5>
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

          <div
            className="main col-md-9 m-3"
            style={{
              backgroundColor: "#ADD6FF",
              padding: "30px",
              borderRadius: "12px",
              maxWidth: "800px",
              margin: "20px auto",
              fontFamily: "system-ui, -apple-system, sans-serif",
            }}
          >
            <h1
              style={{
                fontSize: "2rem",
                fontWeight: "bold",
                marginBottom: "20px",
                textDecoration: "underline",
                color: "#333",
              }}
            >
              Investment Calculator
            </h1>

            {/* Tab Navigation */}
            <div style={{ marginBottom: "30px" }}>
              {["Saving", "Investment", "Retirement"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    marginRight: "10px",
                    padding: "8px 16px",
                    border: "none",
                    backgroundColor:
                      activeTab === tab ? "#0066cc" : "transparent",
                    color: activeTab === tab ? "white" : "#666",
                    borderRadius: "4px",
                    cursor: "pointer",
                    fontSize: "16px",
                    fontWeight: activeTab === tab ? "bold" : "normal",
                    textDecoration: activeTab === tab ? "underline" : "none",
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
                marginBottom: "20px",
              }}
            >
              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "bold",
                    color: "#333",
                  }}
                >
                  Initial Amount
                </label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={initialAmount}
                  onChange={(e) => setInitialAmount(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "none",
                    borderRadius: "8px",
                    fontSize: "16px",
                    backgroundColor: "white",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "bold",
                    color: "#333",
                  }}
                >
                  Monthly Deposit
                </label>
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={monthlyDeposit}
                  onChange={(e) => setMonthlyDeposit(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "none",
                    borderRadius: "8px",
                    fontSize: "16px",
                    backgroundColor: "white",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "bold",
                    color: "#333",
                  }}
                >
                  Duration (Year)
                </label>
                <input
                  type="number"
                  placeholder="Enter Duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "none",
                    borderRadius: "8px",
                    fontSize: "16px",
                    backgroundColor: "white",
                  }}
                />
              </div>

              <div>
                <label
                  style={{
                    display: "block",
                    marginBottom: "8px",
                    fontWeight: "bold",
                    color: "#333",
                  }}
                >
                  Risk Level
                </label>
                <select
                  value={riskLevel}
                  onChange={(e) => setRiskLevel(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "none",
                    borderRadius: "8px",
                    fontSize: "16px",
                    backgroundColor: "white",
                    cursor: "pointer",
                  }}
                >
                  <option value="">Select Risk Level</option>
                  <option value="Low Risk">Low Risk (3% return)</option>
                  <option value="Medium Risk">Medium Risk (7% return)</option>
                  <option value="High Risk">High Risk (12% return)</option>
                </select>
              </div>
            </div>

            {/* Calculate Button */}
            <button
              onClick={calculateProjection}
              style={{
                width: "100%",
                padding: "15px",
                backgroundColor: "#0066cc",
                color: "white",
                border: "none",
                borderRadius: "8px",
                fontSize: "18px",
                fontWeight: "bold",
                cursor: "pointer",
                marginBottom: "20px",
              }}
            >
              Calculate Projection
            </button>

            {/* Results Section */}
            {showResults && (
              <>
                {/* Chart Visualization Placeholder */}
                <div
                  style={{
                    backgroundColor: "white",
                    borderRadius: "8px",
                    padding: "40px",
                    marginBottom: "20px",
                    height: "200px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#666",
                    fontSize: "18px",
                  }}
                >
                  Projection Chart Visualization
                </div>

                {/* Projected Amount */}
                <div
                  style={{
                    backgroundColor: "white",
                    borderRadius: "8px",
                    padding: "20px",
                    marginBottom: "20px",
                    fontSize: "18px",
                    fontWeight: "bold",
                    color: "#333",
                  }}
                >
                  Projected Amount: {formatCurrency(projectedAmount)} after{" "}
                  {duration} years
                  <div
                    style={{
                      fontSize: "14px",
                      fontWeight: "normal",
                      marginTop: "10px",
                      color: "#666",
                    }}
                  >
                    <div>
                      Total Contributions:{" "}
                      {formatCurrency(
                        parseFloat(initialAmount) +
                          parseFloat(monthlyDeposit) * 12 * parseInt(duration)
                      )}
                    </div>
                    <div>
                      Interest Earned:{" "}
                      {formatCurrency(
                        projectedAmount -
                          (parseFloat(initialAmount) +
                            parseFloat(monthlyDeposit) *
                              12 *
                              parseInt(duration))
                      )}
                    </div>
                    <div>
                      Risk Level: {riskLevel} (
                      {riskLevels[riskLevel]?.description})
                    </div>
                  </div>
                </div>

                {/* Save Quote Button */}
                <button
                  onClick={saveQuote}
                  style={{
                    width: "100%",
                    padding: "15px",
                    backgroundColor: "#0066cc",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    fontSize: "18px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  Save Quote
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Investment;
