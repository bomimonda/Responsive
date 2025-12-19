"use client"
import Image from "next/image";
const Gallary = () => {
    let Gallary=new Array(6).fill(6)
    console.log(Gallary);
    
  return (
    <div className="w-[100%] h-auto sm:flex  sm:justify-center gap-[10px]  flex-wrap mt-[50px] m-auto">
        {
            Gallary.map((val,ind)=>{
                return (
                    <Image  height={300} width={90} className="w-[90%] sm:w-[43%] lg:w-[30%] m-auto sm:m-[0px] mt-[20px]" src={`https://preview.colorlib.com/theme/personalportfolio/assets/img/service/services${ind+1}.png`}/>
                )
            })
        }
      
    </div>
  )
}

export default Gallary
