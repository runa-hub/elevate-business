import React from "react";
import Navbar from "../../Pages/Navbar/Navbar";
import { Outlet } from "react-router";
import Footer from "../../Pages/Footer/Footer";
import { ToastContainer } from "react-toastify";


const ElevateLayOut = () => {
  return (
    <div className="bg-black w-full">
      <div>
      <Navbar></Navbar>
      <main>
        <Outlet></Outlet>
      </main>
      <Footer></Footer>
    </div>
    <ToastContainer></ToastContainer>
    </div>
  );
};

export default ElevateLayOut;
