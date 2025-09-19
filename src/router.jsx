import React from "react";
import App from "./App.jsx";
import { createBrowserRouter } from "react-router-dom";
import Phones from "./pages/Phones.jsx";
import ShowPhone from "./pages/ShowPhone.jsx";
import Login from "./pages/Login.jsx";
import ShoppingBasket from "./pages/ShoppingBasket.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { path: "/", element: <Phones /> },
            { path: "/ShowPhone/:id", element: <ShowPhone /> },
            { path: "/login", element: <Login /> },
            { path: "/shopping basket", element: <ShoppingBasket /> },

        ],
    },
]);

export default router;
