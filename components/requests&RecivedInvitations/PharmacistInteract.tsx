import Eye from "@/public/icons/admin/Eye"
import X from "@/public/icons/admin/X"
import Check from "@/public/icons/admin/Check"
import { Dispatch, SetStateAction, useState } from "react";
import PopUp from "./PharmacistPopup";
import { useTranslation } from "next-i18next";


export default function Interact({status, id, name, setShowDetails}: {status: string, id: number, name?: string, setShowDetails:Dispatch<SetStateAction<boolean>>}) {
    const { t } = useTranslation("common");
    const [showPopup, setShowPopup] = useState(false);
    const [popupType, setType] = useState<"reject"| "accept" | null>(null);

    return(
        <div className="w-full flex flex-row gap-3 items-center justify-start">
            <button  
                type="button" 
                title={t("invitations.showDetails")} 
                onClick={()=> setShowDetails(prev => !prev)} 
                aria-label={t("invitations.showDetails")}
            >
                <Eye className="text-black-700 cursor-pointer"  aria-hidden="true"/>
            </button>
            <button
                type="button" 
                title={t("invitations.reject")} 
                aria-label={t("invitations.reject")}
                disabled={status !== "pending"}
                onClick={(e) => {e.stopPropagation(); setType("reject"); setShowPopup(true); }}
            >
                <X className={`${status === "pending" ? "text-black-700 cursor-pointer" : "text-black-200"}`}/>
            </button>
            <button
                type="button" 
                title={t("invitations.accept")} 
                aria-label={t("invitations.accept")}
                disabled={status !== "pending"}
                onClick={(e) => {e.stopPropagation(); setType("accept"); setShowPopup(true); }}
            >
                <Check className={`${status === "pending" ? "text-black-700 cursor-pointer" : "text-black-200"}`}/>
            </button>
            {showPopup && <PopUp id={id} popupType={popupType} setShowPopup={setShowPopup} name={name}/>}
            
        </div>
    )
}
