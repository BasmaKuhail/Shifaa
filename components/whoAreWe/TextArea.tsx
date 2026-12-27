import Text from "./TextItem";
import vision from "@/public/icons/about/vision"
import mission from "@/public/icons/about/mission"
import { useTranslation } from "next-i18next";
import { useRouter } from "next/router";
export default function TextArea(){
    const { t } = useTranslation("common");
    const isEnglish = useRouter().locale === "en";
    return(
        <div dir={isEnglish ? "ltr" : "rtl"} className="flex flex-col lg:flex-row md:flex-row items-center justify-between gap-10 px-10 lg:px-20 md:px-20">
            <div className="flex flex-col gap-2 items-center w-full">
                <Text icon={mission} title={t("about.mission")} text={t("about.missionText")}/>
            </div>

            {/* vertical line */}
            <div className="w-[3px] h-[200px] bg-gradient-to-r from-[#329CCB] to-[#668DCA] hidden lg:block md:block"/>
            {/* hr */}
            <div className="w-[90%] lg:w-full md:w-full h-[1px] bg-gradient-to-r from-[#329CCB] to-[#668DCA] block lg:hidden md:hidden"/>

            <div className="flex flex-col gap-2 items-center w-full">
                <Text icon={vision} title={t("about.vision")} text={t("about.visionText")}/>
            </div>
        </div>
    )
}
