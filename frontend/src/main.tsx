// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import App from "./App.tsx";
import "./App.css";
import Store from "./redux/store.ts";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <Provider store={Store}>
    <App />
  </Provider>,
  // </StrictMode>,
);
