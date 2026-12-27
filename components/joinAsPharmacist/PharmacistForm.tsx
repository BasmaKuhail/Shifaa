import { useTranslation } from "next-i18next";
import { localizeValidation } from "@/utils/localizeValidation";
import { useContext, useEffect, useState } from "react";
import Input from "../register/input";
import { UserContext } from "@/contexts/UserContext";
import { validateInput } from "@/utils/ValidateInput";
import Link from "next/link";

import { IconImage as Image } from "@/components/home/Icon";
import arrowL from "@/public/icons/switchToPharmacist/arrowL";
import { useBreadcrumb } from "@/contexts/BreadcrumbContext"


import {switchToPharmasist} from "@/services/switchToPharmacist"
import PetrolBtn from "../pharmacyDashboard/PharmacyInfo/invitePopup/PetrolBtn";
import { showAlert } from "../alerts/AlertContainer";
import HasPharmacistApplication from "./HasForm";
import ErrorMsg from "../register/ErrorMsg";
import { addUserNotification } from "@/lib/notifications";
export default function PharmacistForm(){
  const { t } = useTranslation("common");

    const [checkBoxChecked, setCheckBoxChecked] = useState(false)
    
    const {user} = useContext(UserContext);
    const handlePreviousPage = () => {
        window.history.back();
    };

    const getInitialUserInfo = () => ({
        fullName: user ? `${user.firstName} ${user.lastName}` : "",
        email: user?.email || "",
        identity_document: null as File | null,
        phone_number: "",
        license_certificate: null as File | null,
        personal_photo: null as File | null,
    });
    const [userInfo, setUserInfo] = useState(getInitialUserInfo);

    const { setCrumbs  } = useBreadcrumb()
    useEffect(() => {
        setCrumbs([
            { title: t("accountFlows.home"), link: "/" },
            { title: t("accountFlows.joinPharmacist"), link: "/switch-to-pharmacist" }
        ])
    }, [t, setCrumbs])
    const [submitLoading, setSubmitLoading] = useState(false);
    const [isSubmited, setIsSubmited] = useState(false);
    
    const handleSubmitForm = async () => {
        setSubmitLoading(true);
        
        if (
            userInfo.phone_number === "" || 
            userInfo.identity_document === null || 
            userInfo.license_certificate === null || 
            userInfo.personal_photo === null
             
        ) {
            showAlert({
                type: "Warning",
                title: t("accountFlows.warning"),
                message: t("accountFlows.requiredFields"),
            });
            setSubmitLoading(false)
            return;
        }
        if (!checkBoxChecked) {
            showAlert({
                type: "Warning",
                title: t("accountFlows.warning"),
                message: t("accountFlows.confirmDocuments"),
            });
            setSubmitLoading(false)
            console.log(userInfo);

            return;
        }

        if (
            !(validateInput(userInfo.identity_document, 'file').isValid &&
            validateInput(userInfo.license_certificate, 'file').isValid &&
            validateInput(userInfo.personal_photo, 'file').isValid &&
            validateInput(userInfo.phone_number, 'mobile').isValid)  
        ) {
            console.log("sth went wrong")
            showAlert({
                type: "Error",
                title: t("accountFlows.error"),
                message: t("accountFlows.invalidField"),
            });
            setSubmitLoading(false)
            return
        }
    try {
        const res = await switchToPharmasist(userInfo.identity_document, userInfo.phone_number, userInfo.license_certificate, userInfo.personal_photo);
        console.log(res);
        if (user) {
            addUserNotification(user.id, {
                type: "success",
                title: t("accountFlows.applicationSubmitted"),
                message: t("accountFlows.applicationReview"),
                href: "/switch-to-pharmacist",
            });
        }
        setSubmitLoading(false);
        showAlert({
            type: "Success",
            title: t("accountFlows.applicationSuccess"),
            message: t("accountFlows.reviewTime"),
        });
        setIsSubmited(true)
        
    } catch (err: unknown) {
        showAlert({
            type: "Error",
            title: t("accountFlows.error"),
            message: err instanceof Error ? err.message : t("accountFlows.unexpected"),
        });
        setSubmitLoading(false);
    }
};
    if(user?.has_pharmacist_application || isSubmited){
        return <HasPharmacistApplication/>
    }
    if (user?.has_pharmacist_application) {
        console.log(user.pharmacy_id)
        return (
            <div className="flex flex-col gap-10">
                <nav className="flex items-center gap-4">
                    <Image src={arrowL} alt="arrow left" className="transform rotate-180 cursor-pointer hidden md:block" onClick={handlePreviousPage}/>
                    <p className="font-semibold text-27px">{t("accountFlows.becomePharmacist")}</p>
                </nav>
                <p className="text-sm">{t("accountFlows.alreadyPharmacy")}</p>
                <Link href={"/"} className="underline text-sm text-gray-600"> {t("accountFlows.backHome")} </Link>
            </div>
        )
    }
    return(
        <div className="flex flex-col gap-10">
                    <nav className="flex items-center gap-4">
                        <Image src={arrowL} alt="arrow left" className="transform rotate-180 cursor-pointer hidden md:block" onClick={handlePreviousPage}/>
                        <p className="font-semibold text-27px">{t("accountFlows.becomePharmacist")}</p>
                    </nav>
                    <p className="text-sm">{t("accountFlows.applyPharmacist")}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-7 w-full">
                        <Input 
                            label={t("accountFlows.name")} 
                            type="text" 
                            inputText={user ? `${user.firstName} ${user.lastName}` : ""} 
                            value={user ? `${user.firstName} ${user.lastName}` : ""} 
                            onChange={(value) => setUserInfo({ ...userInfo, fullName: typeof value === 'string' ? value : '' })} 
                            isTrue={validateInput(user ? `${user.firstName} ${user.lastName}` : "", 'text').isValid} 
                            editable={false}
                        />
                        <Input 
                            label={t("accountFlows.email")} 
                            type="text" 
                            inputText={user? user.email : ""} 
                            value={user?.email || ""} 
                            onChange={(value) => setUserInfo({ ...userInfo, email: typeof value === 'string' ? value : '' })} 
                            isTrue={validateInput(user?.email || "", 'email').isValid} 
                            editable={false}
                        />
                        <ErrorMsg text={localizeValidation(validateInput(user?.email || "", 'email').errorMsg, t)}/>
                        <div className="relative flex flex-col gap-1">
                            <Input 
                                label={t("accountFlows.idPhoto")}
                                type="file"
                                inputText=""
                                value={userInfo.identity_document}
                                onChange={(file) => setUserInfo({ ...userInfo, identity_document: file as File | null})} 
                                isTrue={validateInput(userInfo.identity_document, 'file').isValid}
                            /> 
                            <ErrorMsg text={localizeValidation(validateInput(userInfo.identity_document, 'file').errorMsg, t)}/>
                        </div>    
                        <div className="relative flex flex-col gap-1">                 
                            <Input 
                                label={t("accountFlows.license")} 
                                type="file" 
                                inputText="" 
                                value={userInfo.license_certificate} 
                                onChange={(file) => setUserInfo({ ...userInfo, license_certificate: file as File | null})} 
                                isTrue={validateInput(userInfo.license_certificate, 'file').isValid}
                            />
                            <ErrorMsg text={localizeValidation(validateInput(userInfo.license_certificate, 'file').errorMsg, t)}/>
                        </div>
                        <div className="relative flex flex-col gap-1">
                            <Input 
                                label={t("accountFlows.personalPhoto")} 
                                type="file" 
                                inputText="" 
                                value={userInfo.personal_photo} 
                                onChange={(file) => setUserInfo({ ...userInfo, personal_photo: file as File | null })} 
                                isTrue={validateInput(userInfo.personal_photo, 'file').isValid}
                            />
                            <ErrorMsg text={localizeValidation(validateInput(userInfo.personal_photo, 'file').errorMsg, t)}/>
                        </div>
                        <div className="relative flex flex-col gap-1">
                        <Input 
                            label={t("accountFlows.phone")} 
                            type="text" 
                            inputText={t("accountFlows.enterPhone")} 
                            value={userInfo.phone_number} 
                            onChange={(value) => setUserInfo({ ...userInfo, phone_number: typeof value === 'string' ? value : ''})}
                            isTrue={validateInput(userInfo.phone_number, 'mobile').isValid}
                        />
                        <ErrorMsg text={localizeValidation(validateInput(userInfo.phone_number, 'mobile').errorMsg, t)}/></div>
                    </div>
                    <div className="flex items-center gap-2">
                        <input checked={checkBoxChecked} onChange={() => {setCheckBoxChecked(!checkBoxChecked)}} type="checkbox" id="confirm" name="confirm" className="w-4 h-4" />
                        <p className="text-12px">{t("accountFlows.documentConfirmation")}</p>
                    </div>
                    <div className="flex flex-row items-center gap-5 ">
                        <PetrolBtn text={submitLoading? t("accountFlows.submitting"): t("accountFlows.apply")} onClick={handleSubmitForm} />
                        <Link href={"/"} className="underline text-sm text-gray-600"> {t("accountFlows.cancel")} </Link>
                    </div>
                </div>

    )
}
