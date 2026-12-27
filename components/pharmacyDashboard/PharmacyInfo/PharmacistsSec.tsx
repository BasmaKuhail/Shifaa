import { useTranslation } from "next-i18next";
import Btn from "./Btn";
import invite from "@/public/icons/phcyInfo/invite";
import edit from "@/public/icons/phcyInfo/edit";
import Table from "./pharmacistsTable/Table";
import InvitePopup from "./invitePopup/InvitePopup";
import { useContext, useState } from "react";
import EditPopup from "./EditPopup/EditPopup";
import Card from "./CardContainer";
import { PharmacyContext } from "@/contexts/PharmacyDataContext";
import { UserContext } from "@/contexts/UserContext";
type PharmacistsSecProps = {
    pharmacyName: string;
}


export default function PharmacistsSec({pharmacistRole}:{pharmacistRole:"staff" | "owner" | undefined}) {
  const { t } = useTranslation("common");
        const [showInvitePopup, setShowInvitePopup] = useState(false);
    const [onEdit, setOnEdit] = useState(false);

    return (
        <Card title={t("dashboard.pharmacyStaff") } actions={
            <div className="flex flex-row items-center gap-5">
                <Btn isbloacked={pharmacistRole === "staff" || false} text={t("dashboard.inviteAPharmacist")} icon={invite} onClick={() => {setShowInvitePopup(true)}} />
                {/* <Btn text="تعديل" icon={edit} onClick={() => {setOnEdit(Prev => !Prev)}} /> */}
            </div>
            }
            scrollable
        >
            <div className="w-full flex flex-col">
                <Table onEdit={onEdit} /> 
            </div>
            {showInvitePopup && <InvitePopup  onClose={() => setShowInvitePopup(false)}/>}
        </Card>
    );
}
