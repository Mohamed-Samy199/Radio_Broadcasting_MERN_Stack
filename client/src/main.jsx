import ReactDOM from "react-dom/client";
import App from "./App";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.js";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./index.scss";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "react-toastify/dist/ReactToastify.css";
import "react-simple-typewriter/dist/index";
import { AuthContextProvider } from "./Context/auth";
import { AzkarContextProvider } from "./Context/azkar";

ReactDOM.createRoot(document.getElementById("root")).render(
  <AuthContextProvider>
      <AzkarContextProvider>
        <App />
      </AzkarContextProvider>
  </AuthContextProvider>
);
