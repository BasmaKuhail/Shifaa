import { useTranslation } from "next-i18next";
import { IconImage as Image } from "@/components/home/Icon";
import Card from "../PharmacyInfo/CardContainer";
import search from "@/public/icons/search"
import Row from "../PharmacyInfo/pharmacistsTable/Row";
import StatusHolder from "../MedicineRequests/StatusHolder";
import Sent from "@/public/icons/invitations/sent";
import Resend from "@/public/icons/invitations/resend";
import { InvitationData, viewSentInvitations } from "@/services/pharmacy";
import { useContext, useEffect, useState } from "react";
import { PharmacyContext } from "@/contexts/PharmacyDataContext";
import { formatInvitationDate } from "@/config/date";
import { UserContext } from "@/contexts/UserContext";
import { useRouter } from "next/router";
import Rquests from "./Requests";

export default function Invitations() {
  const { t, i18n } = useTranslation("common");
    const { pharmacy, loading: isPharmacyLoading } =
    useContext(PharmacyContext);

    const {user, loading:userLoading} = useContext(UserContext)
    const [invitations, setInvitations] = useState<InvitationData[]>([]);
    const [isLoadingInvitations, setIsLoadingInvitations] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const router = useRouter()
    useEffect(() => {
        if (!pharmacy?.id) {
            setInvitations([]);
            return;
        }

        let isCancelled = false;

        const fetchInvitations = async () => {
            setIsLoadingInvitations(true);
            setErrorMessage("");

            try {
                const data = await viewSentInvitations(pharmacy.id);

                if (!isCancelled) {
                    setInvitations(data);
                }
                console.log(invitations)
            } catch (error) {
                console.error("Failed to fetch sent invitations:", error);

                if (!isCancelled) {
                    setInvitations([]);
                    setErrorMessage("dashboard.couldNotLoadSentInvitations");
                }
            } finally {
                if (!isCancelled) {
                    setIsLoadingInvitations(false);
                }
            }
        };

        void fetchInvitations();

        return () => {
            isCancelled = true;
        };
    }, [pharmacy?.id]);

    if(!userLoading && user?.pharmacy_role === "staff"){
        router.push("/403")
    }
    return(
        <div className="flex flex-col mt-13 mb-40 w-full">
            <p className="font-semibold text-27px mb-10">{t("dashboard.manageInvitationsAndJoinRequests")}</p>
            <Card title={t("dashboard.sentInvitationsAndStatuses")} scrollable >
                <div className="flex w-full flex-col px-10">
                    <div className="text-black-500 text-inpt">
                        <Row 
                            data={{pharmacistName: t("dashboard.pharmacistName"), phone: t("dashboard.contactNumber"), email: t("dashboard.email"), date:t("dashboard.sentAt"), status: t("dashboard.invitationStatus")}} 
                            isFirst
                            columnClassNames={{
                                pharmacistName: "flex-1",
                                phone: "flex-1",
                                email: "flex-[2]",
                                date:"flex-1",
                                status: "flex-[2]",
                                
                                // resendStatus: "flex-1"
                            }}
                        />
                    </div>
                    {(isPharmacyLoading || isLoadingInvitations) && <p className="py-6 text-center text-black-500">{t("dashboard.loadingSentInvitations")}</p>}

                    {errorMessage &&  <p className="py-6 text-center text-red-500">{t(errorMessage)}</p>}

                    {!(isPharmacyLoading || isLoadingInvitations) && invitations.length === 0 && <p className="py-6 text-center text-black-500">{t("dashboard.noSentInvitations")}</p>}
                    
                    {invitations.map((invitation) => (
                        <div key={invitation.id}  className="flex border-t border-gray-200 w-full items-center text-inpt">
                            <Row 
                                data={{
                                    pharmacistName:
                                    invitation.pharmacist.user.name,
                                    phone:
                                    invitation.pharmacist.phone_number || "—",
                                    email:
                                    invitation.pharmacist.user.email,
                                    date: formatInvitationDate(
                                        invitation.created_at, i18n.language,
                                        ),
                                    status: (
                                    <StatusHolder status={invitation.status} />
                                    )
                                }}
                                columnClassNames={{
                                    pharmacistName: "flex-1",
                                    phone: "flex-1",
                                    email: "flex-[2]",
                                    date:"flex-1",
                                    status: "flex-[2]",
                                    // resendStatus: "flex-1"
                                }}
                            />
                        </div>
                    ))}
                </div>
            </Card>
            <Rquests/>
        </div>
    )
}
