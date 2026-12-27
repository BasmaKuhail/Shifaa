import { useTranslation } from "next-i18next";
import X from "@/public/icons/admin/X"
import Check from "@/public/icons/admin/Check"
import { useState } from "react";
import { useRouter } from "next/router";
import PopUp from "@/components/adminDashboard/requests/InteractRequestPopup";
import PopUpPharmacyRequests from "./PopRequests";


export default function InteractJoinPharm({status, id, name}: {status: string, id: number, name: string|undefined}) {
  const { t } = useTranslation("common");
    const [showPopup, setShowPopup] = useState(false);
    const [popupType, setType] = useState<"reject" | "accept" | null>(null);
    const router = useRouter();

    return(
        <div className="w-full flex flex-row gap-3 items-center justify-start">
            {showPopup && <PopUpPharmacyRequests id={id} popupType={popupType} setShowPopup={setShowPopup} name={name} rejectMsg=""/>}
            <button
                type="button" 
                title={t("dashboard.acceptRequest2")} 
                aria-label={t("dashboard.acceptRequest2")}
                disabled={status !== "pending" }
                onClick={(e) => {e.stopPropagation(); setType("accept"); setShowPopup(true); }}
            >
                <Check className={`${status === "pending" ? "text-black-400 cursor-pointer" : "text-black-200"}`}/>
            </button>
            <button
                type="button" 
                title={t("dashboard.rejectRequest2")} 
                aria-label={t("dashboard.rejectRequest2")}
                disabled={status !== "pending" }
                onClick={(e) => {e.stopPropagation(); setType("reject"); setShowPopup(true); }}
            >
                <X className={`${status === "pending" ? "text-black-400 cursor-pointer" : "text-black-200"}`}/>
            </button>

            
        </div>
    )
}