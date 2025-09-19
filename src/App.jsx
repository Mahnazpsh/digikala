import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./componenets/Header.jsx";
import Footer from "./componenets/Footer.jsx";

export default function App() {
  return (
    <div>
      <Header />
      <main className="main mt-24">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
