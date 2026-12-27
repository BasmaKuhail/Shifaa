import { useTranslation } from "next-i18next";
import Link from "next/link";

export default function MedRequests(){
    const { t } = useTranslation("common");
    return(
        <div className="flex flex-row gap-2 justify-center items-center pb-5">
            {t("invitations.noMedicineRequests")} <Link href="/request-medication" className="text-blue-1000 font-semibold underline">{t("invitations.requestMedicine")}</Link>
        </div>
    )
}
