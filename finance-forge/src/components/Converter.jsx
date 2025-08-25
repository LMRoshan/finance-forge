import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import { Link } from "react-router";

const Converter = () => {
  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [convertedAmount, setConvertedAmount] = useState(null);
  const [exchangeRates, setExchangeRates] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const mockExchangeRates = {
    USD: { EUR: 0.85, GBP: 0.73, USD: 1, BRL: 0.2, JPY: 0.0091, TRY: 0.11 },
    EUR: { USD: 1.18, GBP: 0.86, EUR: 1, BRL: 0.17, JPY: 0.0077, TRY: 0.094 },
    GBP: { USD: 1.37, EUR: 1.16, GBP: 1, BRL: 0.15, JPY: 0.0066, TRY: 0.081 },
    BRL: { USD: 0.2, EUR: 0.17, GBP: 0.15, BRL: 1, JPY: 0.0015, TRY: 0.022 },
    JPY: {
      USD: 0.0091,
      EUR: 0.0077,
      GBP: 0.0066,
      BRL: 0.0015,
      JPY: 1,
      TRY: 0.014,
    },
    TRY: { USD: 0.11, EUR: 0.094, GBP: 0.081, BRL: 0.022, JPY: 0.014, TRY: 1 },
  };

  useEffect(() => {
    setExchangeRates(mockExchangeRates);
  }, []);

  const handleConvert = (e) => {
    e.preventDefault();

    if (!amount || amount <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    setLoading(true);
    setError("");

    setTimeout(() => {
      try {
        const rate = exchangeRates[fromCurrency]?.[toCurrency];
        if (rate) {
          const result = (parseFloat(amount) * rate).toFixed(2);
          setConvertedAmount(result);
        } else {
          setError("Exchange rate not available");
        }
      } catch (err) {
        setError(`Conversion failed: ${err.message}`);
      } finally {
        setLoading(false);
      }
    }, 500);
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setConvertedAmount(null);
  };

  const getCurrencySymbol = (currency) => {
    const symbols = {
      USD: "$",
      EUR: "€",
      GBP: "£",
      BRL: "R$",
      JPY: "¥",
      TRY: "₺",
    };
    return symbols[currency] || currency;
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
            className="converter col-md-10 mt-3"
            style={{
              backgroundColor: "#ADD6FF",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              maxWidth: "800px",
              margin: "0 auto",
              height: "fit-content",
            }}
          >
            <h5 className="fw-bolder text-decoration-underline mb-4">
              Currency Converter
            </h5>

            <div>
              <div className="mb-3">
                <label htmlFor="amount" className="form-label fw-bold">
                  Amount
                </label>
                <input
                  type="number"
                  className="form-control"
                  id="amount"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="0"
                  step="0.01"
                />
              </div>

              <div className="row mb-3">
                <div className="col-5">
                  <label htmlFor="fromCurrency" className="form-label fw-bold">
                    From
                  </label>
                  <select
                    className="form-select"
                    id="fromCurrency"
                    value={fromCurrency}
                    onChange={(e) => setFromCurrency(e.target.value)}
                  >
                    <option value="USD">USD</option>
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="BRL">BRL</option>
                    <option value="JPY">JPY</option>
                    <option value="TRY">TRY</option>
                  </select>
                </div>

                <div className="col-2 d-flex align-items-end justify-content-center">
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm"
                    onClick={swapCurrencies}
                    title="Swap currencies"
                  >
                    ⇄
                  </button>
                </div>

                <div className="col-5">
                  <label htmlFor="toCurrency" className="form-label fw-bold">
                    To
                  </label>
                  <select
                    className="form-select"
                    id="toCurrency"
                    value={toCurrency}
                    onChange={(e) => setToCurrency(e.target.value)}
                  >
                    <option value="EUR">EUR</option>
                    <option value="GBP">GBP</option>
                    <option value="USD">USD</option>
                    <option value="BRL">BRL</option>
                    <option value="JPY">JPY</option>
                    <option value="TRY">TRY</option>
                  </select>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary w-100 mb-3"
                onClick={handleConvert}
                disabled={loading || !amount}
              >
                {loading ? "Converting..." : "Convert"}
              </button>

              {error && (
                <div className="alert alert-danger" role="alert">
                  {error}
                </div>
              )}

              {convertedAmount && !error && (
                <div
                  className="result mt-3 p-3"
                  style={{
                    backgroundColor: "white",
                    borderRadius: "6px",
                    border: "2px solid #0d6efd",
                  }}
                >
                  <h6 className="text-center mb-2">Conversion Result</h6>
                  <div className="text-center">
                    <span className="fs-4 fw-bold text-primary">
                      {getCurrencySymbol(fromCurrency)}
                      {amount} {fromCurrency}
                    </span>
                    <div className="my-2">
                      <span className="text-muted">equals</span>
                    </div>
                    <span className="fs-3 fw-bold text-success">
                      {getCurrencySymbol(toCurrency)}
                      {convertedAmount} {toCurrency}
                    </span>
                  </div>
                  <div className="text-center mt-2">
                    <small className="text-muted">
                      1 {fromCurrency} = {getCurrencySymbol(toCurrency)}
                      {exchangeRates[fromCurrency]?.[toCurrency]} {toCurrency}
                    </small>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Converter;
