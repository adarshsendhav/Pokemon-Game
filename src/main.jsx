import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "tailwindcss/index.css";
import App from "./App.jsx";
import { PokeProvider } from "./context/PokeContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PokeProvider>
      <App />
    </PokeProvider>
  </StrictMode>
);
