import IconHolder from "./IconHolder";

import loggout from "@/public/icons/profile/logout"
import LanguageSwitch from "./LanguageSwitch"
import ProNotCont from "./ProfileNotification/ProfileNotificationsContainer";
import { useContext } from "react";
import { UserContext } from "@/contexts/UserContext";
import { useRouter } from "next/router";
import ProNotContSkeleton from "./ProfileNotification/ProNotContSkeleton";


export default function Header(){
    const router = useRouter();
    const {user, loading} = useContext(UserContext);
    
    if (loading) {
        return (
            <div dir={router.locale === "en" ? "rtl" : "ltr"} className="bg-white p-2 flex flex-row gap-10 items-center border-b border-black-200 justify-between px-4 md:px-8 lg:px-20 xl:px-30">
                <ProNotContSkeleton />
                <LanguageSwitch />
            </div>
        );
    }
        
    return(
        <div dir={router.locale === "en" ? "rtl" : "ltr"} className="bg-white p-2 flex flex-row gap-10 items-center border-b border-black-200 justify-between px-4 md:px-8 lg:px-20 xl:px-30">
            
            {user ? <ProNotCont user={user} /> : 
            <div dir="ltr" className="flex flex-row-reverse gap-2 items-center" onClick={() => router.push("/auth/login")}>
                {localStorage.getItem('token') 
                    ?
                        <p className="text-inpt font-semibold text-red">{router.locale === "en" ? "Unable to load user" : "يتعذر تحميل المستخدم"}</p>
                    : 
                        <>
                            <IconHolder icon={loggout} isNotification={false} width={17} height={17}/> 
                            <p className="text-inpt font-bold cursor-pointer hover:underline">{router.locale === "en" ? "Log in" : "تسجيل الدخول"}</p>
                        </>
                }
            </div>
            }
            <LanguageSwitch />

        </div>
    )
}
