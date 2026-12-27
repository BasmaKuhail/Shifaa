import { IconImage as Image } from "@/components/home/Icon";
import logo from "@/public/icons/logo";


import NavItem from "./NavItem";
import { useRouter } from "next/router";
import { otherDashboardItems } from "@/config/navigations";
import { UserContext } from "@/contexts/UserContext";
import { useContext } from "react";
import type { NavItem as NavItemType } from "@/types/NavItemType";
import { useTranslation } from "next-i18next";



export default function SideNav({sideNavArr}: {sideNavArr: NavItemType[]}) {
    const { t } = useTranslation("common");
    const router = useRouter();
    const {user, loading} = useContext(UserContext)

    const SideArr = () => {
        
        if(user?.pharmacy_role === "staff"){
            return(
                sideNavArr.filter((item)=> item.link !== "/pharmacy-dashboard/invitations")
            )    
        }
        return sideNavArr;
    }
    const finalArr = SideArr()
    if(loading){
        return(<p>{t("common.loading")}</p>)
    }else{
        return(
            <div className="bg-white h-screen border-e border-e-black-200 w-full flex flex-col gap-4 justify-between items-start p-5 "> 
                <div className="w-full flex flex-col gap-4">
                    <Image src={logo} alt="Logo"  className=" m-[2px] cursor-pointer" onClick={() => router.push("/")}/>

                    <div className="flex flex-col gap-3 mt-10 w-full">
                        {finalArr.map((item) => ( 
                            <NavItem key={item.id} icon={item.icon} label={item.label} link={item.link} />
                        ))}
                    </div>
                </div>
                
                
                <div className="flex flex-col gap-3 mt-10 w-full border-t border-t-black-200 pt-5">
                    {otherDashboardItems.map((item) => (
                        <NavItem key={item.id} icon={item.icon} label={item.label} link={item.link} />
                    ))}
                </div>
            </div>
        )}
}
