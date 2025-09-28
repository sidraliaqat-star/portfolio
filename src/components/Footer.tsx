"use client";
import React from "react";
import { FaGithub, FaFacebook, FaTiktok } from "react-icons/fa";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="container mx-auto flex flex-col items-center gap-4">
        <p>&copy; {new Date().getFullYear()} My Portfolio. All rights reserved.</p>
        <div className="flex space-x-6">
          <a href="https://github.com" target="_blank"><FaGithub size={24} /></a>
          <a href="https://facebook.com" target="_blank"><FaFacebook size={24} /></a>
          <a href="https://tiktok.com" target="_blank"><FaTiktok size={24} /></a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
