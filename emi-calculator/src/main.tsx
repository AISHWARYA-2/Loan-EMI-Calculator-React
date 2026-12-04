import React from "react";
import ReactDOM from "react-dom/client";
import EmiCalculator from "./EmiCalculator";
// @ts-expect-error CSS is loaded by the bundler and has no TypeScript declarations.
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <main className="page">
      <EmiCalculator />
    </main>
  </React.StrictMode>,
);
