import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css"; // Global styles and theme

createRoot(document.getElementById("root")!).render(<App />);
