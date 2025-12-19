
import { Rufina ,Rubik} from "next/font/google";
import Card1 from "./Card1";
const rufina = Rufina({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});
const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});

const Six = () => {
  return (
    <div className="h-auto mt-[50px]  sm:w-[90%] m-auto w-[100%]">
        <h1 className={`text-[29px]   sm:text-[32px] md:text-[45px] lg:text-[55px] lg:w-[750px]   sm:w-[600px] px-[20px] ${rufina.className}`}>
            Some Possitive Feedback  That Encourage Us
        </h1>
        <Card1/>
      
    </div>
  )
}

export default Six
