import Image from "next/image";
import React from "react";
import { Rufina ,Rubik} from "next/font/google";
const rufina = Rufina({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});
const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});


const Card1 = () => {
  let data = [
    {
      user: "https://preview.colorlib.com/theme/personalportfolio/assets/img/gallery/blog1.png",
      name: "Bradley Erickson",
      titel: "UI/UX Designer",
      decription:
        "Consectetur adipisicing elit, seddosdoe eiusmod tempor incididunt utore etstes dolore magna aliqua. Ut imminim restai veniam, quis nostrud.",
    },
     {
      user: "https://preview.colorlib.com/theme/personalportfolio/assets/img/gallery/blog2.png",
      name: "Bradley Erickson",
      titel: "UI/UX Designer",
      decription:
        "Consectetur adipisicing elit, seddosdoe eiusmod tempor incididunt utore etstes dolore magna aliqua. Ut imminim restai veniam, quis nostrud.",
    },
     {
      user: "https://preview.colorlib.com/theme/personalportfolio/assets/img/gallery/blog3.png",
      name: "Bradley Erickson",
      titel: "UI/UX Designer",
      decription:
        "Consectetur adipisicing elit, seddosdoe eiusmod tempor incididunt utore etstes dolore magna aliqua. Ut imminim restai veniam, quis nostrud.",
    },
  ];
  return (
    <div className="flex  flex-wrap w-[100%]">
      <div className="h-[max-content]   w-[90%] py-[80px] sm:w-[100%] sm:flex sm:justify-center gap-x-[40px] content-start sm:gap-y-[30px] flex-row flex-wrap  md:m-[0px]   mt-[30px] m-auto">
        {
            data.map((val,ind)=>{
                return(
                    <div className="border-[1px] pl-[30px] mt-[20px] py-[30px] pr-[20px] sm:w-[350px] lg:h-[300px] lg:w-[400px] sm:py-[20px] flex flex-col   justify-center gap-y-[30px] h-[max-content] border-gray-200">
          <div className="flex items-center gap-x-[20px] ">
            <div className="cir h-[70px] w-[70px]">
              <Image
                width={70}
                height={70}
                src={val.user}
              />
            </div>
            <div className="flex flex-col gap-y-[5px]">
                <h1 className={`text-[#ec5b53] font-semibold text-[18px] ${rufina.className}`}>Bradley Erickson</h1>
            <p className="text-[13px] text-gray-400">UI/UX Designer</p>
            </div>
          </div>
          <p className="text-[16px] leading-[35px] text-[#000a2d]">
            Consectetur adipisicing elit, seddosdoe eiusmod tempor incididunt utore etstes dolore magna aliqua. Ut imminim restai veniam, quis nostrud.
          </p>
        </div>
                )
            })
        }
      </div>
    </div>
  );
};

export default Card1;
