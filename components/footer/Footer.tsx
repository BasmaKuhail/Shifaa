import logo from "@/public/icons/logo";
import { IconImage as Image } from "@/components/home/Icon";

import Link from "next/link";

import phone from "@/public/icons/footer/phone"
import msg from "@/public/icons/footer/message"

import instegram from "@/public/icons/footer/instegram"
import facebook from "@/public/icons/footer/facebook"
import linkedin from "@/public/icons/footer/linkedin"
import Arrow from "@/public/icons/pharmacies/arrowHeadR";
import ArrowRight from "@/public/icons/error/arrowRight";
import { useRouter } from "next/router";


export default function Footer(){
    const isEnglish = useRouter().locale === "en";
    return(
        <div 
            dir={isEnglish ? "ltr" : "rtl"}
            className="
                pt-20
                lg:pt-15 md:pt-15
                flex flex-col gap-20
                lg:bg-white md:bg-white 
                w-full lg:p-15 
                md:p-15 p-5 px-4 md:px-8 lg:px-20 xl:px-30">
            <div className="
                    grid grid-cols-2 grid-rows-2 gap-8 items-center justify-center
                    md:flex md:flex-row md:justify-between md:items-center
                    lg:flex lg:flex-row lg:justify-between lg:items-center"
            >
                <div className="grid col-start-1 row-start-1 gap-3
                        lg:flex lg:flex-col lg:gap-6 lg:w-[26%]
                        md:flex md:flex-col md:gap-6 md:w-[26%]"
                >
                    <Image src={logo} alt="Logo"   />
                    <p className="lg:text-btn md:text-btn text-xs">
                        {isEnglish ? "Shifaa connects patients with pharmacies across Gaza, making it faster and easier to find medicines reliably." : "تربط منصة شِفاء المرضى بالصيدليات في جميع أنحاء قطاع غزة، لتجعل عملية البحث عن الدواء أسرع، أسهل، وأكثر موثوقية."}
                    </p>
                </div>
                <div className="
                        grid col-start-2 row-start-1 gap-3
                        lg:flex lg:flex-col lg:gap-6
                        md:flex md:flex-col md:gap-6"
                >
                    <nav className="flex flex-row gap-6">
                        <Image src={phone} alt="phone" />
                        <p className="lg:text-btn md:text-btn text-xs">970592374234+</p>
                    </nav>
                    <nav className="flex flex-row gap-6">
                        <Image src={msg} alt="msg" />
                        <p className="lg:text-btn md:text-btn text-xs">shifaawebsite@gmail.com</p>
                    </nav>


                    
                </div>

                <div className="
                        grid gap-3 col-start-1 row-start-2  w-full
                        lg:flex lg:flex-col w-[26%]
                        md:w-[26%]"
                >
                    <p className="lg:text-btn md:text-btn text-sm font-bold">{isEnglish ? "Subscribe" : "اشترك معنا"}</p>
                    <p className="lg:text-btn md:text-btn text-xs text-black-500 "> 
                        {isEnglish ? "Subscribe for blog updates." : "اشترك للحصول على تحديثات فورية للمدونة."}
                    </p>
                    <div 
                        className="
                        bg-white p-2
                        rounded-[10px]
                        relative 
                        text-xs
                        lg:text-inpt md:text-inpt
                        border border-blue-1100 
                        lg:rounded-[6px]
                        lg:p-4">
                        <input 
                            className={`w-full focus:outline-none ${isEnglish ? "pr-12" : "pl-12"}`}
                            placeholder={isEnglish ? "Enter your email address" : "ادخل عنوان بريدك الالكتروني"}
                        />
                        <button 
                            className={`
                                px-2 ${isEnglish ? "right-0 rounded-r-[9px] lg:rounded-r-[5px]" : "left-0 rounded-l-[9px] lg:rounded-l-[5px]"}
                                absolute top-0 h-full
                                lg:px-4
                                bg-blue-1000 text-white 
                                flex items-center justify-center 
                                cursor-pointer 
                                hover:bg-blue-900 transition`}
                            
                            type="submit"
                            aria-label="Send message"
                        >
                            <ArrowRight className={`${isEnglish ? "" : "rotate-180"} text-white`} />
                        </button>
                    </div>
                </div>
                <nav className="col-start-2 row-start-2 w-full gap-5 justify-center text-blue-1100 lg:hidden md:hidden">
                    <div className="flex flex-row gap-4 justify-center items-center">
                        <div className="flex border border-black-50 rounded-full p-3 aspect-square justify-center items-center hover:bg-black-50">
                            <Image 
                                src={facebook} 
                                alt="facebook" 
                                className="w-3 h-3 object-contain"
                            />
                        </div>
                        <div className="flex border border-black-50 rounded-full p-3 aspect-square justify-center items-center hover:bg-black-50">
                            <Image 
                                src={instegram} 
                                alt="instegram" 
                                className="w-3 h-3 object-contain"
                            />
                        </div>
                        <div className="flex border border-black-50 rounded-full p-3 aspect-square justify-center items-center hover:bg-black-50">
                            <Image 
                                src={linkedin} 
                                alt="linkedin" 
                                className="w-3 h-3 object-contain"
                            />
                        </div>
                    </div>
                    
                </nav>
            </div>
            <div className="flex flex-row justify-between border-t border-t-black-50 pt-2 text-inpt items-center">
                <nav className="hidden lg:flex md:flex flex-row gap-5 justify-center text-blue-1100">
                    <div className="flex border border-black-50 rounded-full p-3 aspect-square justify-center items-center hover:bg-black-50">
                        <Image src={facebook} alt="facebook" className="w-4 h-4 object-contain"/>
                    </div>
                    <div className="flex border border-black-50 rounded-full p-3 aspect-square justify-center items-center hover:bg-black-50">
                        <Image src={instegram} alt="instegram" className="w-4 h-4 object-contain"/>
                    </div>
                    <div className="flex border border-black-50 rounded-full p-3 aspect-square justify-center items-center hover:bg-black-50">
                        <Image src={linkedin} alt="linkedin" className="w-4 h-4 object-contain"/>
                    </div>
                    
                </nav>
                <p className="text-xs lg:text-inpt md:text-inpt">{isEnglish ? "© 2026 Shifaa. All rights reserved." : "جميع الحقوق محفوظة لـ شِفاء © 2026."}</p>
                <Link className="text-xs lg:text-inpt md:text-inpt" href="#"><p className="hover:underline">{isEnglish ? "Privacy policy" : "سياسة الخصوصية"}</p></Link>
            </div>
        </div>
    )
}
