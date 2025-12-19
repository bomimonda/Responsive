import { Rufina ,Rubik} from "next/font/google";
const rufina = Rufina({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});
const rubik = Rubik({
  subsets: ["latin"],
  weight: ["400", "700"], // normal + bold
});

const Five = () => {
  return (
    <div
      className="h-[400px] sm:px-[70px]  mt-[90px] w-full bg-top bg-center sm:gap-y-[20px] bg-cover bg-no-repeat flex flex-col md:px-[0px] md:flex-row md:items-center md:justify-around items-start justify-center"
      style={{
        backgroundImage: "url('https://preview.colorlib.com/theme/personalportfolio/assets/img/gallery/section_bg02.jpg')",
      }}
    >
      <h1 className={`text-[#ec5b53] ${rufina.className} font-semibold text-[25px] sm:text-[45px] md:text-[50px] lg:text-[55px] md:w-[550px] lg:w-[600px] px-[25px] mb-4 `}>
        Don't worry for contact, I'm available
      </h1>
      <button className='bg-[#ec5b53] mx-[20px] whitespace-nowrap rounded-[5px] text-white text-[16px] sm:text-[18px]   sm:text-[20px] font-semibold sm:font-medium px-4 py-2'>
        Contact Me Now
      </button>
    </div>
  )
}

export default Five;
