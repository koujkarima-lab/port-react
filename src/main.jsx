import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";       // your main component
import "./App.css";                 // your CSS

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);

