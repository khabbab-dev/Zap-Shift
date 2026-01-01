import React from "react";
import { Outlet } from "react-router";
import Footer from "../Pages/Shared/Footer/Footer";
import Navbar from "../Pages/Shared/Navbar/Navbar";

const RootLayout = () => {
  return (
    <div className="max-w-7.5xl mx-auto px-4 min-h-screen">
      <header className="py-4">
        <Navbar />
      </header>
      <Outlet />
      <Footer />
    </div>
  );
};

export default RootLayout;
