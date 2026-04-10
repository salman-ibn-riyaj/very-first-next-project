import Image from "next/image";
import React from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoFacebook } from "react-icons/io";
import footerIcon from "../../assets/images/logo.png";
const Footer = () => {
  return (
    <div className="bg-[#001931] text-white py-6">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex gap-1 items-center">
          <Image
            src={footerIcon}
            alt="navIcon"
            className="h-12.5 w-auto"
          ></Image>
          <h2 className="text-purple-500 font-medium">HERO.IO</h2>
        </div>

        <div>
          <h2>Social Links</h2>

          <div className="flex gap-3">
            <span className="p-1 bg-white rounded-full text-black">
              <FaXTwitter />
            </span>
            <span className="p-1 bg-white rounded-full text-black">
              <FaLinkedin />
            </span>
            <span className="p-1 bg-white rounded-full text-black">
              <IoLogoFacebook />
            </span>
          </div>
        </div>
      </div>
      <p className="text-center my-5">&copy; 2026@ salman shah</p>
    </div>
  );
};

export default Footer;
