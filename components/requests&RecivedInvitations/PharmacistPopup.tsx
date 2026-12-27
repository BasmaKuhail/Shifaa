import { showAlert } from "@/components/alerts/AlertContainer";
import PetrolBtn from "@/components/pharmacyDashboard/PharmacyInfo/invitePopup/PetrolBtn";
import PopupContainer from "@/components/pharmacyDashboard/PharmacyInfo/PopUpContainer";
import { interactIvitaion } from "@/services/invitiations";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";


import { Dispatch, SetStateAction, useState } from "react";

type popUpProps = {
    id:number, 
    popupType: "reject" | "accept" | null, 
    setShowPopup:Dispatch<SetStateAction<boolean>>, 
    name:string | undefined, 
}
export default function PopUp ({id, popupType, setShowPopup, name}:popUpProps){
    const { t } = useTranslation("common");
    const [ isSubmitting, setIsSubmited] = useState(false);

    const router = useRouter()
    const onClose = () => {
        setShowPopup(false);
    };
    const handleAccept = async () => {
        setIsSubmited(true);
        
            try {
                await interactIvitaion(id, "accepted")
                showAlert({
                    type:"Success",
                    title:t("common.success"),
                    message:t("invitations.accepted")
                });
        
                
                router.reload()
            } catch (error) {
                console.error(error);
                showAlert({
                    type:"Error",
                    title:t("common.error"),
                    message:t("accountFlows.unexpected")
                });
            }finally{
                setIsSubmited(false)
                setShowPopup(false);
            }
    }


    const handleReject = async () => {
        setIsSubmited(true);
        try {
            await interactIvitaion(id, "rejected")
            showAlert({
                    type:"Success",
                    title:t("common.success"),
                    message:t("invitations.rejected")
                });
            router.reload()
        } catch (error) {
            console.error(error);
                showAlert({
                    type:"Error",
                    title:t("common.error"),
                    message:t("accountFlows.unexpected")
            });
        } finally{
            setIsSubmited(false)
            setShowPopup(false);
        }
    }
    
    const text = () => {
        if(popupType === "accept")
            return t("invitations.confirmAccept", { name: name ?? "" })
        else if (popupType === "reject")
            return t("invitations.confirmReject", { name: name ?? "" })
    }
    const functionToCall = () => {
        if(popupType === "accept"){
            handleAccept()
            return
        }
        else if (popupType === "reject"){
            handleReject()
            return
        }
    }
        return(
            <PopupContainer onClose={onClose}>
                <div className="flex flex-col items-center justify-center mt-5">
                    <p className="text-btn font-semibold">{text()}</p>
                    <div className="flex flex-row items-center gap-5 mt-5">
                        <PetrolBtn text={isSubmitting ? t("accountFlows.submitting") : t("invitations.yes")} onClick={() => functionToCall()}/>
                        <PetrolBtn text={t("invitations.no")} onClick={onClose}/>
                    </div>
                </div>
            </PopupContainer>
        )
    }
