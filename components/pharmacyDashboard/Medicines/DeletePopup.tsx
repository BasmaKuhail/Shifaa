import { useTranslation } from "next-i18next";
import { useState } from "react";
import PetrolBtn from "../PharmacyInfo/invitePopup/PetrolBtn";
import PopupContainer from "../PharmacyInfo/PopUpContainer";
import { deleteMedicine } from "@/services/medication";
import { showAlert } from "@/components/alerts/AlertContainer";

export default function DeleteMedPopup ({id, onClose}:{id:number, onClose:() => void}){
  const { t } = useTranslation("common");
    const [ isSubmitting, setIsSubmited] = useState(false);
    
    const deleteMed = async() => {
        try{
            setIsSubmited(true);
            await deleteMedicine(id);

            showAlert({
                type:"Success",
                title:t("dashboard.success3"),
                message: t("dashboard.medicineDeletedSuccessfully")
            })
        }catch(error:unknown){
            console.error(error)
            showAlert({
                type:"Error",
                title:t("dashboard.error2"),
                message: error instanceof Error && error.message ? error.message : t("dashboard.somethingWentWrong2")
            })
        }finally{
            setIsSubmited(false);
        }
    }
    
    return(
        <PopupContainer onClose={onClose}>
            <div className="flex flex-col items-center justify-center mt-5">
                <p className="text-btn font-semibold">{t("dashboard.youAreAboutToDeleteThisMedicine")}</p>
                <div className="flex flex-row items-center gap-5 mt-5">
                    <PetrolBtn text={isSubmitting? t("dashboard.submitting2") : t("dashboard.delete")} onClick={() => deleteMed()}/>
                    <PetrolBtn text={t("dashboard.cancel")} onClick={onClose}/>
                </div>
            </div>
        </PopupContainer>
    )
}
