"use client";
import React from "react";
import Navbar from "./Navbar";

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between p-4">
        <h1 className="text-2xl font-bold">My Portfolio</h1>
        <Navbar />
      </div>
    </header>
  );
};

export default Header;
