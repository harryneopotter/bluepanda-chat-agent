import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { WidgetApp } from "./WidgetApp.js";

const rootElement = document.getElementById("root");

if (rootElement === null) {
  throw new Error("Widget root element was not found.");
}

createRoot(rootElement).render(
  <StrictMode>
    <WidgetApp />
  </StrictMode>
);
