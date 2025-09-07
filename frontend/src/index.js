import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./assets/styles.css";

let lastScrollY = window.scrollY || window.pageYOffset;
let rotation = 0;

window.addEventListener("scroll", () => {
  const scrollY = window.scrollY || window.pageYOffset;
  const delta = scrollY - lastScrollY;
  // Clockwise if scrolling down, anti-clockwise if up
  rotation += delta * 0.5; // Adjust multiplier for speed
  document.documentElement.style.setProperty('--half-sphere-rotate', `${rotation}deg`);
  lastScrollY = scrollY;
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);