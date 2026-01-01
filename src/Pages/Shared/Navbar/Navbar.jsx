import React from "react";
import Logo from "../../../Components/Logo/Logo";
import { NavLink } from "react-router";

const Navbar = () => {
  const links = (
    <>
      <NavLink>Services</NavLink>
      <NavLink>Coverage</NavLink>
      <NavLink>About Us</NavLink>
      <NavLink>Pricing</NavLink>
      <NavLink>Blog</NavLink>
      <NavLink>Contact</NavLink>
    </>
  );
  return (
    <div className="w-full sticky top-0 z-50 backdrop-blur-md bg-base-100/80 border-b border-base-300 rounded-2xl py-3">
      <div className="navbar max-w-none px-4 md:px-8">
        {/* Left Section */}
        <div className="navbar-start">
          {/* Mobile Menu */}
          <div className="md:hidden">
            <label htmlFor="mobile-menu" className="btn btn-ghost">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </label>

            <input type="checkbox" id="mobile-menu" className="drawer-toggle" />

            <div className="drawer-side z-50">
              <label htmlFor="mobile-menu" className="drawer-overlay"></label>
              <ul className="menu p-4 w-72 min-h-full bg-base-100 backdrop-blur-xl">
                {links}
              </ul>
            </div>
          </div>

          {/* Logo */}
          <Logo></Logo>
        </div>

        {/* Center Menu (Tablet + Desktop) */}
        <div className="navbar-center hidden md:flex">
          <ul className="menu menu-horizontal gap-3">{links}</ul>
        </div>

        {/* Right Section */}
        <div className="navbar-end">
          <a className="btn btn-primary btn-sm md:btn-md">Get Started</a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
