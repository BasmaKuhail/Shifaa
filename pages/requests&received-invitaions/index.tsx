import Breadcrumb from "@/components/Breadcrumb";
import Card from "@/components/pharmacyDashboard/PharmacyInfo/CardContainer";
import RequestInvitation from "@/components/requests&RecivedInvitations/RequestInvitation";
import { useBreadcrumb } from "@/contexts/BreadcrumbContext";
import LandingLayout from "@/layouts/LandingLayout";
import { useEffect } from "react";
import { useTranslation } from "next-i18next";

export default function RequestInvitationIndex(){
    const { t } = useTranslation("common");
    const { crumbs, setCrumbs } = useBreadcrumb()
    useEffect(() => {
        setCrumbs([
            { title: t("common.home"), link: "/" },
            { title: t("invitations.breadcrumb"), link: "/requests&received-invitaions" }
        ])
        }, [t, setCrumbs])
    return(
        <LandingLayout>
            <div className="flex flex-col w-full mt-10 gap-15 px-4 md:px-8 lg:px-20 xl:px-30 pt-40 pb-20 bg-blue-100">
                <div className="flex w-full mt-5">
                    <Breadcrumb breadcrumbArr={crumbs}/>
                </div>
                <Card scrollable>
                    <RequestInvitation/>
                </Card> 
            </div>

        </LandingLayout>

    )
}
