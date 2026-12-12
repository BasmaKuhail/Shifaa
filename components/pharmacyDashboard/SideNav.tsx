import { IconImage as Image } from "@/components/home/Icon";
import logo from "@/public/icons/logo";


import NavItem from "./NavItem";
import { useRouter } from "next/router";
import { label } from "framer-motion/client";
import { otherDashboardItems } from "@/config/navigations";
import { UserContext } from "@/contexts/UserContext";
import { useContext } from "react";



export default function SideNav({sideNavArr}: {sideNavArr: {id: number, icon: any, label: string, link: string}[]}) {
    const router = useRouter();
    const {user, loading} = useContext(UserContext)

    const SideArr = () => {
        
        if(user?.pharmacy_role === "staff"){
            return(
                sideNavArr.filter((item)=> item.label !== "الدعوات")
            )    
        }
        return sideNavArr;
    }
    const finalArr = SideArr()
    if(loading){
        return(<p>loading</p>)
    }else{
        return(
            <div className="bg-white h-screen border-l border-l-black-200 w-full flex flex-col gap-4 justify-between items-start p-5 "> 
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