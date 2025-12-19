import Image from "next/image";
import { Rufina, Rubik } from "next/font/google";
const rufina = Rufina({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});
const Card = () => {
  let list = [
    {
      icon: "image.png",
      titel: "Website Design",
      decription:
        "Free resource that will help nderstand thecv designc process and improve theroi  nderstand the design process andisei impro are of vquality.",
    },
    {
      icon: "megaphone.png",
      titel: " Digital Marketing",
      decription:
        "Free resource that will help nderstand thecv designc process and improve theroi  nderstand the design process andisei impro are of vquality.",
    },
    {
      icon: "pen-tool.png",
      titel: "UI/UX Design",
      decription:
        "Free resource that will help nderstand thecv designc process and improve theroi  nderstand the design process andisei impro are of vquality.",
    },
  ];
  return (
    <div className=" mx-auto  sm:justify-start md:justify-between    flex-wrap sm:flex w-[90%]">
      {list.reverse().map((val, ind) => {
        return (
          <div className="h-[400px]   flex flex-col   mb-[25px] items-center justify-center gap-y-[20px]  m-auto lg:m-[0px]  border-gray-300 border-[1px]  sm:w-[250px]   lg:w-[28%]">
            <div className="h-[85px] rounded-full flex justify-center items-center bg-[#FFF4F4] w-[85px]">
              <Image src={`/${val.icon}`} width={40} height={40} />
            </div>
            <h1
              className={` ${rufina.className} text-[#000a2d]   font-medium  text-[25px]`}
            >
              {val.titel}
            </h1>
            <p className="text-[16px]  text-center w-[90%]">{val.decription}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Card;
