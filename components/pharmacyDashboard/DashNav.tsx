import { IconImage as Image } from "@/components/home/Icon";
import x from "@/public/icons/dashboard/x"
import { ReactNode, useContext, useState } from "react";
import { UserContext } from "@/contexts/UserContext";
import ProNotContSkeleton from "../header/ProfileNotification/ProNotContSkeleton";
import HeaderDeopDown from "@/components/header/dropdown/DropDown"
import ProfileIconContainer from "../header/ProfileIconContainer";
import downArrow from "@/public/icons/profile/downArrowHead"
import LanguageSwitch from "../header/LanguageSwitch";
import { useTranslation } from "next-i18next";

type mobileNavProps ={
    children:ReactNode,
    isMenuOpened:boolean,
    setIsMenuOpened:(isMenuOpened: boolean) => void
}
export default function DashNav({children, isMenuOpened, setIsMenuOpened}:mobileNavProps){
    const { t } = useTranslation("common");
    const {user, loading} = useContext(UserContext);
    const [profileOpened, setProfileOpened] = useState(false);
    
    return(
        <div className="flex flex-col py-6 ps-4 gap-8">
            <div className="w-fit bg-black-10 p-2 rounded-full" onClick={() => setIsMenuOpened(!isMenuOpened)}>
                <Image src={x} alt="x" width={10}/>
            </div>
            {loading && 
                <div className="bg-white p-2 flex flex-row gap-10 items-center border-b border-black-200 justify-between px-4 md:px-8 lg:px-20 xl:px-30">
                    <ProNotContSkeleton/>
                </div>
            }
            <div className="w-full">
                {user && 
                    <div className="relative" onClick={() => setProfileOpened(true)}>
                        <div className="flex flex-row items-center justify-between gap-5 ">
                            <div className="flex flex-row items-center gap-2">
                                <ProfileIconContainer width={40} isCircle={false}/>
                                <div className="flex flex-col gap-0">
                                    <p className="text-input">{user.firstName}</p>
                                    <p className="text-12px text-black-500">{t(`dashboard.roles.${user.role}`, { defaultValue: user.role })}</p>
                                </div>
                            </div>
                            <Image src={downArrow} alt="" className="cursor-pointer"/>
                        </div>
                            <div className="absolute top-full end-0 z-50 shadow-lg">
                                {profileOpened && <HeaderDeopDown user={user} profileOpened={profileOpened} setProfileOpened={setProfileOpened}/>}
                            </div>
                        </div>
                }
            </div>
            
            <LanguageSwitch />
            {children}
        </div>
    )
}
