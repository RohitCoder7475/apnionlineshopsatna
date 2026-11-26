import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { SelectionProvider } from "./context/Selection.jsx";
import "./styles.css";
createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <SelectionProvider>
      <App />
    </SelectionProvider>
  </BrowserRouter>
);
