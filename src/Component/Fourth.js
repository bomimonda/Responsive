import { Rufina, Rubik } from "next/font/google";
import Gallary from "./Gallary";
const rufina = Rufina({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});
const Fourth = () => {
  let list = ["All", "Branding", "Logo", "UI/UX", "Web Design"];
  return (
    <div className="h-auto w-[100%]">
      <div className="px-[25px]   lg:flex lg:items-center lg:justify-between sm:mx-auto mt-[40px] sm:w-[90%]">
        <h1
          className={`text-[28px] sm:w-[90%]    sm:text-[37px]  md:text-[45px] lg:text-[45px] md:w-[500px] lg:w-[450px]    mb-[50px] md:mb-[30px] text-[#000a2d]  pt-[30px] ${rufina.className}`}
        >
          What Services you will Get from me!
        </h1>
        <div className="flex gap-x-[20px]  font-medium gap-y-[10px]   content-start flex-wrap">
          {list.map((val, ind) => {
            return (
              <p
                className={`text-[16px] ${
                  ind == 0
                    ? 'before:content-[""] relative before:absolute before:bottom-[-5px] before:h-[3px] before:bg-amber-300  before:w-[100%]'
                    : ""
                } font-semibold`}
              >
                {val}
              </p>
            );
          })}
        </div>
      </div>
      <Gallary/>
    </div>
  );
};

export default Fourth;
