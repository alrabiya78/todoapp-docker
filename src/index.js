import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

// Create root
const root = ReactDOM.createRoot(document.getElementById("root"));

// Render app inside StrictMode (helps detect potential issues in dev)
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// Optional: Performance monitoring (only in production with analytics endpoint)
import reportWebVitals from "./reportWebVitals";

if (process.env.NODE_ENV === "production") {
  reportWebVitals((metric) => {
    // Example: send to Google Analytics / custom endpoint
    fetch("/analytics", {
      method: "POST",
      body: JSON.stringify(metric),
      keepalive: true,
      headers: { "Content-Type": "application/json" },
    });
  });
}
