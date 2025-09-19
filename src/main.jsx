import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import router from "./router";
import ProviderRedux from "./ProviderRedux/ProviderRedux.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css'

ReactDOM.createRoot(document.getElementById("root")).render(
    <StrictMode>
        <ProviderRedux>
            <RouterProvider router={router} />
        </ProviderRedux>
    </StrictMode>
);
