import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./index.css";
import App from "./App.tsx";

import PreparationProvider from "./context/PreparationProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PreparationProvider>
      <App />
    </PreparationProvider>
  </StrictMode>,
);
