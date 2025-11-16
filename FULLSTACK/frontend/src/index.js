import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.js"; // harus cocok dengan nama file
import "bulma/css/bulma.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
