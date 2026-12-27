import Image from "next/image";
import med from "@/public/images/MedNotFound.svg"
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
export default function MedNotFoundC2A(){
    const { t } = useTranslation("common");
    const router = useRouter();
    const isEnglish = router.locale === "en";
    return(
        <div dir={isEnglish ? "ltr" : "rtl"} className="p-5 px-10 flex flex-col md:flex-row w-full bg-gradient-to-r from-[#329CCB] to-[#668DCA] rounded-[10px] justify-between">
            <div className="flex flex-col gap-5 text-white mt-10">
                <p className="text-title font-bold">{t("search.notFound")}</p>
                <p className="text-21px">{t("search.notFoundText")}</p>
                <div className="flex flex-row p-3 rounded-full w-fit px-15 bg-white text-center justify-center text-blue-500 cursor-pointer" onClick={() => void router.push('/request-medication')}>
                    {t("search.requestMedicine")}
                </div>
            </div>
            <Image src={med} alt="medicine"/>

        </div>
    )
}
