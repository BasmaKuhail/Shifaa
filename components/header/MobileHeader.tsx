import LanguageSwitch from "./LanguageSwitch";
import { IconImage as Image } from "@/components/home/Icon";
import logo from "@/public/icons/logo";
import menu from "@/public/icons/header/burgerMenu";
import { useContext, useState } from "react";
import HomeNav from "./HomeMobileNav";
import profile from "@/public/icons/profile.jpg"
import { UserContext } from "@/contexts/UserContext";
import { useRouter } from "next/router";


export default function MobileHeader (){
    const [isMenuOpened, setIsMenuOpened] = useState(false);
    const isEnglish = useRouter().locale === "en";
    
    return(
        <div dir={isEnglish ? "ltr" : "rtl"} className="flex flex-row justify-between items-center w-[90%] mt-25 flex items-center">
            <Image src={logo} alt="Logo" width={106} />
            <div className="flex items-center gap-3">
            <LanguageSwitch />
            <button type="button" aria-label={isEnglish ? "Open menu" : "فتح القائمة"} aria-expanded={isMenuOpened} className="bg-white p-2 rounded-[10px] aspect-square flex items-center justify-center cursor-pointer" onClick={() => setIsMenuOpened(!isMenuOpened)}>
                <Image src={menu} alt="" />
            </button>
            </div>
            {isMenuOpened && (
                <>
                    <div 
                        className="fixed inset-0 bg-black/30 z-40"
                        onClick={() => setIsMenuOpened(false)}
                    />

                    <div className="w-[60%] h-full md:w-[40%] fixed top-0 end-0 h-screen bg-white z-50">
                        <HomeNav isMenuOpened={isMenuOpened} setIsMenuOpened={setIsMenuOpened}/>
                    </div>
                </>
                )}
        </div>
    )
}
