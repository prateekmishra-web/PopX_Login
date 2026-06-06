import React from "react";
import ReactDOM from "react-dom/client";
import "./AuthStyles.css";
import AuthButtons from "./AuthButtons";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <AuthButtons />
  </React.StrictMode>,
);
