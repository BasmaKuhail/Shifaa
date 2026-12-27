import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
import PetrolBtn from "../pharmacyDashboard/PharmacyInfo/invitePopup/PetrolBtn";
import Success from "@/public/icons/submited/success";
export default function HasPharmacistApplication() {
  const { t } = useTranslation("common");
    const router = useRouter();
    return(
        <div className="flex flex-col items-center gap-7 text-27px font-[500]">
            <p className="text-27px font-[500]">{t("accountFlows.applicationReceived")}</p>
            <div
                className="
                flex h-[200px] w-[200px] items-center justify-center rounded-full
                bg-[linear-gradient(90deg,#329CCB_0%,#668DCA_100%)]
                shadow-[0_4px_50px_-4px_#B4E8FF]
                "
            >
                <Success className="w-[100px] h-[100px] text-white"/>
                
            </div>
            <p className="text-27px font-[500]">{t("accountFlows.pleaseWaitReview")}</p>

            <PetrolBtn text={t("accountFlows.backHome")} onClick={() => router.push("/")}/>
        </div>
    )
}
