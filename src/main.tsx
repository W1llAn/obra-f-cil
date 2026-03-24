/**
 * main.tsx
 * Punto de entrada principal de la aplicación React.
 * Renderiza el componente raíz <App /> en el elemento DOM con id="root".
 * Importa los estilos globales de index.css.
 */

import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Inicializa React y renderiza la aplicación en el elemento raíz del DOM
createRoot(document.getElementById("root")!).render(<App />);
