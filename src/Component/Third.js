import Card from "./Card"
import { Rufina ,Rubik} from "next/font/google";
const rufina = Rufina({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});

const Third = () => {
  return (
    <div >
               <h1 className={`text-[26px] sm:w-[90%]    sm:text-[33px] pl-[15px] md:text-[45px] lg:text-[55px] md:w-[500px] lg:w-[650px]  md:mx-[70px] sm:mx-auto mb-[50px] md:mb-[30px] text-[#000a2d]  pt-[30px] ${rufina.className}`}>
            What Services you will Get from me!
        </h1>
           <Card/>
    </div>
  )
}

export default Third
