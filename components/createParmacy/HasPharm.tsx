import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import PetrolBtn from "../pharmacyDashboard/PharmacyInfo/invitePopup/PetrolBtn";
import Image from "next/image";
import Success from "@/public/icons/submited/success";
export default function HasPharm() {
  const { t } = useTranslation("common");
    const router = useRouter();
    return(
        <div className="flex flex-col items-center gap-7 text-27px font-[500]">
            <p className="text-27px font-[500]">{t("accountFlows.alreadyJoined")}</p>
            <p className="text-27px font-[500]">{t("accountFlows.goDashboard")}</p>

            <PetrolBtn text={t("accountFlows.dashboard")} onClick={() => router.push("/pharmacy-dashboard/pharmInfo")}/>
        </div>
    )
}