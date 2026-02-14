import { GoogleOAuthProvider } from "@react-oauth/google";
import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";

import App from "./App.jsx";
import { reducers } from "./reducers/reducers.js";
import "./index.css";

const store = configureStore({ reducer: reducers });

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <GoogleOAuthProvider
        clientId={`${import.meta.env.VITE_PUBLIC_GOOGLE_API_TOKEN}`}
      >
        <App />
      </GoogleOAuthProvider>
    </Provider>
  </StrictMode>
);
