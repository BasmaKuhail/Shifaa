import ContactForm from "./Form";
import Image from "next/image";
import phsist from "@/public/images/phsist.svg"
import { useRouter } from "next/router";
export default function ContatcSec(){
    const isEnglish = useRouter().locale === "en";
    return( 
        <div dir={isEnglish ? "ltr" : "rtl"} className="flex flex-col lg:flex-row md:flex-row w-full items-stretch">
            <div className="lg:w-1/2 md:w-1/2">
                <ContactForm />
            </div>
                
            <div className="lg:w-1/2 md:w-1/2 flex flex-row items-center justify-center hidden lg:block md:block">
                <Image src={phsist} alt="" className={`h-full object-cover ${isEnglish ? "rounded-r-[10px]" : "rounded-r-[10px] scale-x-[-1]"}`}/>
            </div>
        </div>
    )
}
