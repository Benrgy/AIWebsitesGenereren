import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const container = document.getElementById("root")!;

// Voorgerenderde pagina's bevatten al HTML: die nemen we over (hydrate).
// De lege schil (dev-server en 404.html) rendert gewoon vanaf nul.
if (container.hasChildNodes()) {
  hydrateRoot(container, <App />);
} else {
  createRoot(container).render(<App />);
}
