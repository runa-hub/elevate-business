import React from "react";
import Navbar from "../Pages/Navbar/Navbar";
import { Outlet } from "react-router";
import { ToastContainer } from "react-toastify";


const AuthLayOut = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <ToastContainer></ToastContainer>
    </div>
  );
};

export default AuthLayOut;
