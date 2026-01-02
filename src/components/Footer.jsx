import React from "react";
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo / About */}
        <div>
          <h1 className="text-2xl font-bold text-emerald-500 mb-4"><span className="text-red-700">Job</span>Portal</h1>
          <p className="text-gray-400 text-sm">
            Connecting talent with top companies. Find your dream job or the perfect candidate today.
          </p>
        </div>

        {/* Quick Links */}
        <div className="mb-4">
          <h2 className="font-semibold mb-4">Quick Links</h2>
          <ul className=" text-gray-400 text-sm">
            <Link to="/"><li className="hover:text-white cursor-pointer mb-2">Home</li></Link>
            <Link to="/jobs" ><li className="hover:text-white cursor-pointer mb-2">Jobs</li></Link>
            {/* <Link to="/browse"><li className="hover:text-white cursor-pointer mb-2">Browse</li></Link> */}
            <li className="hover:text-white cursor-pointer mb-2">Blog</li>
            <li className="hover:text-white cursor-pointer ">Contact</li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h2 className="font-semibold mb-4">Resources</h2>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="hover:text-white cursor-pointer">Career Tips</li>
            <li className="hover:text-white cursor-pointer">Resume Help</li>
            <li className="hover:text-white cursor-pointer">Interview Prep</li>
            <li className="hover:text-white cursor-pointer">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer">Terms & Conditions</li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h2 className="font-semibold mb-4">Newsletter</h2>
          <p className="text-gray-400 text-sm mb-3">
            Welcome in job portal website ..  
          </p>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center px-4 max-w-7xl mx-auto">
        <p className="text-gray-500 text-sm mb-4 md:mb-0">
          &copy; {new Date().getFullYear()} JobPortal. All rights reserved.
        </p>
        <div className="flex gap-4 text-gray-400 text-lg">
          <FaFacebookF className="hover:text-white cursor-pointer" />
          <FaTwitter className="hover:text-white cursor-pointer" />
          <FaLinkedinIn className="hover:text-white cursor-pointer" />
          <FaInstagram className="hover:text-white cursor-pointer" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
