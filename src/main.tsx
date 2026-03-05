import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { RecipeProvider } from "./context/RecipeContext";
import "./styles/global.css";
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RecipeProvider>
      <App />
    </RecipeProvider>
  </StrictMode>
);