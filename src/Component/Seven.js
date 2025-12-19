import Image from "next/image";
import React from "react";
import { Rufina, Rubik } from "next/font/google";

const rufina = Rufina({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});
const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});

const Seven = () => {
  return (
    <div className=" h-auto  py-[30px]  sm:py-[50px]  px-[15px] lg:flex lg:justify-center   py-[60px] bg-[#FFFAFC] w-[100%]">
      <div className=" sm:w-[90%] md:w-[730px] m-auto lg:w-[40%] lg:m-[0px]">
        <h1
          className={`text-[25px] sm:text-[35px] md:text-[50px] md:w-[560px] lg:text-[40px] lg:w-[90%] ${rufina.className}`}
        >
          If Not Now, When? Let’s Work Together!
        </h1>
        <p className="text-[16px] sm:text-[18px] lg:text-[17px] lg:w-[90%] lg:my-[40px] lg:leading-[30px] lg:pr-[80px] mt-[20px] text-justify">
          Consectetur adipiscing elit, sed do eiusmod tempor ididunt ut labore
          et dolore magna aliqua. Quis ipsum suspendisces gravida. Risus commodo
          viverra.
        </p>
        <Image
          height={30}
          className="my-[30px]"
          width={160}
          src={
            "https://preview.colorlib.com/theme/personalportfolio/assets/img/gallery/sin.png.webp"
          }
        />
      </div>
      <div className="w-[100%] h-auto   py-[30px] sm:w-[90%] sm:m-auto sm:mt-[40px] md:w-[730px] lg:w-[40%] lg:m-[0px] flex flex-col gap-y-[20px] mt-[20px]">
        <input type="text" className="bg-white text-[17px] px-[20px] py-[13px] w-[100%] "  placeholder=" Full Name"/>
         <input type="text" className="bg-white text-[17px] px-[20px] py-[13px] w-[100%] "  placeholder="Email Address"/>
         <textarea className="bg-white h-[250px] w-[100%] py-[20px] px-[20px] text-[17px]" placeholder="Message">

         </textarea>
         <button className="text-[17px] text-white  py-[10px] bg-[#ec5b53]">
            Send Message
         </button>
      </div>
    </div>
  );
};

export default Seven;
