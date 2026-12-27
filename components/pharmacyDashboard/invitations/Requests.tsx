import { useTranslation } from "next-i18next";
import Card from "../PharmacyInfo/CardContainer";
import Row from "../PharmacyInfo/pharmacistsTable/Row";
import StatusHolder from "../MedicineRequests/StatusHolder";

import { InvitationData, viewJoinRequests, viewSentInvitations } from "@/services/pharmacy";
import { useContext, useEffect, useState } from "react";
import { PharmacyContext } from "@/contexts/PharmacyDataContext";
import { formatInvitationDate } from "@/config/date";
import { UserContext } from "@/contexts/UserContext";
import { useRouter } from "next/router";
import InteractJoinPharm from "./Interact";

export default function Rquests() {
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
                const data = await viewJoinRequests(pharmacy.id);

                if (!isCancelled) {
                    setInvitations(data);
                }
                console.log(invitations)
            } catch (error) {
                console.error("Failed to fetch sent invitations:", error);

                if (!isCancelled) {
                    setInvitations([]);
                    setErrorMessage("dashboard.couldNotLoadJoinRequests");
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
        <div className="flex flex-col gap-10 mt-13 mb-40 w-full">
            <Card title={t("dashboard.joinRequests")} scrollable >
                <div className="flex w-full flex-col px-10">
                    <div className="text-black-500 text-inpt">
                        <Row 
                            data={{pharmacistName: t("dashboard.pharmacistName"), phone: t("dashboard.contactNumber"), email: t("dashboard.email"), date:t("dashboard.sentAt"), status: t("dashboard.invitationStatus"), interact:t("dashboard.actions")}} 
                            isFirst
                            columnClassNames={{
                                pharmacistName: "flex-1",
                                phone: "flex-1",
                                email: "flex-[2]",
                                date:"flex-1",
                                status: "flex-1",
                                interact: "flex-1"
                            }}
                        />
                    </div>
                    {(isPharmacyLoading || isLoadingInvitations) && <p className="py-6 text-center text-black-500">{t("dashboard.loadingReceivedInvitations")}</p>}

                    {errorMessage &&  <p className="py-6 text-center text-red-500">{t(errorMessage)}</p>}

                    {!(isPharmacyLoading || isLoadingInvitations) && invitations.length === 0 && <p className="py-6 text-center text-black-500">{t("dashboard.noInvitations")} </p>}
                    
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
                                    ),
                                    interact:<InteractJoinPharm status={invitation.status} id={invitation.id} name={invitation.pharmacist.user.name}/>
                                }}
                                columnClassNames={{
                                    pharmacistName: "flex-1",
                                    phone: "flex-1",
                                    email: "flex-[2]",
                                    date:"flex-1",
                                    status: "flex-1",
                                    interact: "flex-1"
                                }}
                            />
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    )
}
