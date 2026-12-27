import { useTranslation } from "next-i18next";
import Breadcrumb from "@/components/Breadcrumb";
import Card from "@/components/pharmacyDashboard/PharmacyInfo/CardContainer";
import PetrolBtn from "@/components/pharmacyDashboard/PharmacyInfo/invitePopup/PetrolBtn";
import { useBreadcrumb } from "@/contexts/BreadcrumbContext";
import { ApplicationFile, PharmacistApplication, PharmacyApplication } from "@/types/PharmacistApplication";
import { useContext, useEffect, useState } from "react";
import PopUp from "./InteractRequestPopup";
import FileViewer from "./FileViewer";
import EmptyPetrolBtn from "./EpmtyPetrolBtn";
import Input from "@/components/register/input";
import { showAlert } from "@/components/alerts/AlertContainer";
import { AdminRequestContext } from "@/contexts/AdminPharmacistsRequestsContext";
import { AdminPharmacyRequestContext } from "@/contexts/AdminPharmcyRequestsContext";
import Columen from "./columen";
type requestDetailsProps = {
    request?: PharmacistApplication | PharmacyApplication,
    type: "pharmacist" | "pharmacy"
}

type ColumnProps = {
    c1: string;
    c2: ApplicationFile | string | undefined | null;
};


export default function RequestDetails({request : initialRequest, type }: requestDetailsProps) {
  const { t } = useTranslation("common");
    const { crumbs, setCrumbs } = useBreadcrumb();

    const { getRequestById } = useContext(AdminRequestContext);
    const { getPharmRequestById } = useContext(AdminPharmacyRequestContext);
    console.log(initialRequest)
    const request =
        initialRequest?.id !== undefined
            ? type === "pharmacist"
                ? getRequestById(initialRequest.id) ?? initialRequest
                : getPharmRequestById(initialRequest.id) ?? initialRequest
            : undefined;
    const pharmacistRequest =
    type === "pharmacist" ? request as PharmacistApplication | undefined : undefined;

    const pharmacyRequest =
        type === "pharmacy" ? request as PharmacyApplication | undefined : undefined;

    useEffect(() => {
        setCrumbs([
            { 
                title: type === "pharmacist" ? t("dashboard.pharmacistApplications") : t("dashboard.pharmacyApplications"),
                link:  type === "pharmacist" ? "/admin-dashboard/pharmacist-requests" : "/admin-dashboard/pharmacy-requests",
            },
            { 
                title: t(type === "pharmacist" ? "dashboard.pharmacistRequestNumber" : "dashboard.pharmacyRequestNumber", { id: request?.id }),
                link: type === "pharmacist" ? `/admin-dashboard/pharmacist-requests/pharmacist-request-details/${request?.id}` : `/admin-dashboard/pharmacy-requests/pharmacy-request-details/${request?.id}`
            }
        ])
    }, [request?.id, type, t, setCrumbs])
    const [showPopup, setShowPopup] = useState(false);
    const [popupType, setType] = useState<"reject" | "delete" | "accept" | null>(null);

    const [rejectReason, setRejectReason] = useState("");
    const checkRejectMsg = () => {
        if(rejectReason === ""){
            showAlert({
                type: "Warning",
                title: t("dashboard.warning"),
                message: t("dashboard.pleaseEnterAReasonForRejection")
            })
            return false;
        }
        return true;
    }
    return(
        <div  className="flex flex-col gap-10 mt-13 mb-40 xl:w-[80%] lg:w-full">
            <div className="flex flex-row gap-2 items-center">
                {/* <Link href="/admin-dashboard/requests">
                    <Image src={leftAttow} alt="arrow left" className="rotate-180"/>
                </Link> */}
                <p className="text-27px font-[500]">{t("dashboard.requestDetails")}</p>
            </div>
            <Breadcrumb breadcrumbArr={crumbs}/>
            <Card scrollable>
                <div className="flex w-full flex-col gap-5 ">
                    <div className="flex flex-col border border-black-200 rounded-[10px]">
                        <div className="bg-blue-1000 text-white px-3 py-4 font-[500] text-21px rounded-t-[10px] border-b border-black-200">{t("dashboard.requestDetails")}</div>
                        {type === "pharmacist" ?(
                            <div>
                                <Columen c1={t("dashboard.customerName")} c2={pharmacistRequest?.name} />
                                <Columen c1={t("dashboard.email")} c2={pharmacistRequest?.email} />
                                <Columen c1={t("dashboard.requestDate")} c2={pharmacistRequest?.date} />
                                <Columen c1={t("dashboard.phoneNumber")} c2={pharmacistRequest?.phone_number} />
                                <Columen c1={t("dashboard.identityDocument")} c2={pharmacistRequest?.identity_document} />
                                <Columen c1={t("dashboard.personalPhoto")} c2={pharmacistRequest?.personal_photo} />
                                <Columen c1={t("dashboard.professionalLicense")} c2={pharmacistRequest?.license_certificate} />
                                <Columen c1={t("dashboard.status")} c2={pharmacistRequest?.status ? t(`statuses.${pharmacistRequest.status}`, { defaultValue: pharmacistRequest.status }) : undefined} />
                            </div>)
                            :(
                                <div>
                                    <Columen c1={t("dashboard.pharmacyName")} c2={pharmacyRequest?.pharmacy_name} />
                                    <Columen c1={t("dashboard.pharmacistName")} c2={pharmacyRequest?.owner_name} />
                                    <Columen c1={t("dashboard.requestDate")} c2={pharmacyRequest?.date} />
                                    <Columen c1={t("dashboard.phoneNumber")} c2={pharmacyRequest?.phone_number} />
                                    <Columen c1={t("dashboard.address")} c2={pharmacyRequest?.address} />
                                    <Columen c1={t("dashboard.pharmacyLicense")} c2={pharmacyRequest?.health_license} />
                                    <Columen c1={t("dashboard.pharmacyLogo")} c2={pharmacyRequest?.logo} />
                                    <Columen c1={t("dashboard.status")} c2={pharmacyRequest?.status ? t(`statuses.${pharmacyRequest.status}`, { defaultValue: pharmacyRequest.status }) : undefined} />
                                </div>
                            )
                            }

                    </div>
                    {showPopup && request && 
                        <PopUp 
                            id={request.id} 
                            popupType={popupType} 
                            type = {type}
                            setShowPopup={setShowPopup} 
                            name={type === "pharmacist"? pharmacistRequest?.name : pharmacyRequest?.pharmacy_name} 
                            rejectMsg={String(rejectReason ?? "")}
                        />
                    }
                    {(request?.status === "pending") && <>
                        <div className="flex flex-col">
                            <Input 
                                editable={true} 
                                type="textarea" 
                                label={t("dashboard.reasonForRejection")} 
                                inputText={t("dashboard.forExampleTheIdentityDocumentIsUnclear")} 
                                value={rejectReason} 
                                isTrue={true} 
                                onChange={(value) => setRejectReason(String(value ?? ""))}
                            />
                        </div>

                        <div className="flex flex-row gap-3 items-center">
                            <PetrolBtn text={t("dashboard.acceptRequest2")} onClick={() => {setType("accept"); setShowPopup(true)}}/>
                            <EmptyPetrolBtn text={t("dashboard.rejectRequest2")} onClick={() => {setType("reject"); checkRejectMsg() ? setShowPopup(true) : () => {}}}/>
                        </div>
                    </>}
                    
                </div>

            </Card>
        </div>

    )
}
