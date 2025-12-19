import Image from "next/image";
import React from "react";
import { FaInstagramSquare } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa";
import { IoLogoTwitter } from "react-icons/io5";
const Footer = () => {
  return (
    <div className="bg-[#080827] py-[60px] h-[max-content]">
      <Image
        height={80}
        className="m-[auto] h-[40px] object-cover w-[250px]"
        width={180}
        src={`https://preview.colorlib.com/theme/personalportfolio/assets/img/logo/logo2_footer.png.webp`}
      />
      <h1 className="text-[28px] sm:text-[45px] text-center py-[25px] font-medium text-white">
        hireme@portfolio.com
      </h1>
      <p className="text-[17px] my-[15px] text-center text-white">
        221B Baker Street, Post office Box 353
      </p>
      <p className="text-[17px] text-center text-white">
        Park Road, USA - 215431
      </p>
    <div className="md:flex  md:mt-[30px]   h-[50px] md:items-center md:justify-around lg:justify-center lg:flex-col lg:gap-y-[20px]">
          <p className="text-[14px] mt-[20px] md:mt-[0px] leading-[28px] px-[20px] text-gray-700">
        @ Copyright 2025 All rights reserved | This template is made with
      </p>
      <div className="flex h-[50px] md:h-[0px]  items-center">
        <p className="text-[14px]  leading-[28px] px-[20px] text-gray-500"> Stay connected:</p>
        <div className="flex  gap-x-[10px]">
            <FaInstagramSquare className="text-gray-500" />
        <FaFacebookF className="text-gray-500" />
        <IoLogoTwitter className="text-gray-500" />
        </div>
      </div>
        </div>
    </div>
  );
};

export default Footer;
