import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Bounce, Flip, Slide, ToastContainer } from "react-toastify";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
    <ToastContainer theme="dark" transition={Slide} />
  </BrowserRouter>,
);
