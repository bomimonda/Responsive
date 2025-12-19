"use client";
import Image from "next/image";
import { useState } from "react";
import { Rufina } from "next/font/google";
import Second from "@/Component/Second";

  const rufina = Rufina({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});

import { GiHamburgerMenu } from "react-icons/gi";
import Third from "@/Component/Third";
import Fourth from "@/Component/Fourth";
import Five from "@/Component/Five";
import Six from "@/Component/Six";
import Seven from "@/Component/Seven";
import Footer from "@/Component/Footer";
export default function Home() {

  let list = ["Home", "About", "Services", "Blog", "Contact"];
  let [toggel, settoggel] = useState(false);

  function Dom() {
    settoggel(!toggel);
  }
  return (
   <>
    <div
      className="h-[100vh] w-full relative  overflow-y-hidden  bg-top bg-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: "url('/h1_hero.jpg.webp')",
      }}
    >
      <div className="h-[85px] flex items-center lg:justify-between w-[100%] bg-white">
       <div>
         <Image
          src="/logo.png.webp"
          className="pl-[30px]"
          height={80}
          width={240}
        />
       </div>
       <div className=" hidden lg:flex font-semibold  lg:gap-x-[60px] items-center  xl:gap-x-[50px] lg:pr-[30px] xl:pr-[40px]">
        {
          list.map((val,ind)=>{
            return (
              <p className="text-[18px]">{val}</p>
            )
          })
        }
         <button className="text-[17px] hidden xl:flex bg-[#EC5B53]  font-semibold rounded-[5px] px-[20px] py-[10px] text-white">Get Free Consultant</button>
       </div>
      
      </div>
      <div
        className={` ${
          toggel == true ? "h-[250px]" : "h-[65px]"
        } py-[10px] overflow-hidden transition-all absolute   ease-in duration-300 flex-col flex lg:hidden w-[100%] bg-[#4c4c4c]`}
      >
        <div className="flex items-center  justify-end w-[100%] pr-[20px] ">
          <button
            onClick={() => Dom()}
            className="bg-black rounded-[5px] flex items-center gap-x-[10px] flex-row-reverse text-[white] px-[20px] py-[10px] font-bold"
          >
            {" "}
            <GiHamburgerMenu className="text-white text-[19px] inline-block" />
            MENU
          </button>
        </div>
        <div
          className={`bg-[#4c4c4c]   ${
            toggel == true
              ? "h-[250px] transition-all ease-in duration-600"
              : "h-[0px]  transition-all ease-in duration-300 "
          }`}
        >
          <div className="text-white  font-semibold font-sans text-[15px]">
            {list.map((val, ind) => {
              return <p className=" pl-[15px] mt-[2px] py-[5px]">{val}</p>;
            })}
          </div>
        </div>
      </div>
      <div className="content h-[100%] lg:h-[80%] xl:pt-[40px]  flex flex-col px-[20px] md:px-[40px]    lg:px-[80px]  justify-center   gap-y-[25px]   xl:gap-y-[10px]">
        <p className="text-[20px] capitalize font-medium text-[#EC5B53]">GET EVERY SINGLE SOLUTIONS</p>
        <h1 className={`${rufina.className} text-[30px]  xl:w-[600px] sm:text-[45px] lg:text-[55px] xl:text-[70px] text-gray-700`}>I’m Designer Haris F. Watson</h1>
        <p className="text-[17px] w-[90%] md:w-[630px] lg:text-[17px]   sm:text-[18px] md:text-[20px]   lg:leading-[35px] text-gray-500">
jhorem rfpsum golo sidt amet, consectetur adipiscing elit, eiusmod tempor incididunt utcjhg labore bet dolore magna aliqua. Quis ipsum suspendisse ultrices gravida.
        </p>
        <div className="flex gap-x-[40px]">
          <button  className="bg-[#EC5B53] mt-[40px] py-[13px] rounded-[5px] px-[35px] text-white w-[max-content]">
          Learn More
        </button>
                <button  className="bg-transparent hidden  sm:flex text-[15px] text-gray-500 border-[0.5px] border-[#EC5B53] mt-[40px] py-[13px] rounded-[5px] px-[35px] text-black w-[max-content]">
          Get Hire
        </button>
        </div>
      </div>
    </div>
{/* "    Section2" */}
<Second/>
{/* "    Section3" */}
<Third/>
<Fourth/>
<Five/>
<Six/>
<Seven/>
<Footer/>
   </>
  );
}
