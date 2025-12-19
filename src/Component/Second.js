import { Rufina ,Rubik} from "next/font/google";
const rufina = Rufina({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});
const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});
const Second = () => {
  return (
    <div className=" lg:h-[500px] h-[max-content] pb-[40px]   sm:w-[95%] sm:mx-auto lg:flex w-[100%] ">
      <div className="sm:px-[30px] md:w-[90%] md:m-auto">
        <h1 className={`text-[24px] sm:text-[33px] pl-[15px] sm:px-[25px] lg:leading-[55px] text-[#000a2d] pt-[30px] ${rufina.className}`}>
          Designing With Passion While Exploring The World.
        </h1>
        <p className="text-[16px] text-justify text-[#10285d] lg:w-[85%]  lg:leading-[30px] leading-[26px]   mt-[20px] px-[15px]">
          Consectetur adipiscing elit, sed do eiusmod tempor ididunt ut labore
          et dolore magna aliqua. Quis ipsum suspendisces gravida. Risus commodo
          viverra sebfd dho eiusmod tempor maecenas accumsan lacus.
        </p>
        <p className="text-[16px] leading-[30px] lg:w-[85%] lg:leading-[30px] text-[#10285d] mt-[20px] px-[15px]">
          Consectetur adipiscing elit, sed do eiusmod tempor ididunt ut labore
          et dolore magna aliqua.
        </p>
      </div>
      <div className="sm:px-[30px] md:w-[90%] md:m-auto">
        <h1 className={`text-[25px] sm:text-[33px] text-[#000a2d] mt-[20px]  pl-[15px] ${rufina.className}`}>
        Any Type Of Query
        
       <br/>
          & Discussion.
       
    
        </h1>

        <p className={`${rubik.className} mt-[20px]  text-[#10285d] pl-[15px] text-[18px]`}>
            Late talk with me
        </p>
        <p className={`${rubik.className} mt-[20px] pl-[15px] text-[#000a2d] font-medium text-[25px] sm:text-[30px] underline`}>
            hire@colorlib.com
        </p>
       
      </div>
    </div>
  );
};

export default Second;
