import Image from "next/image";
import Title from "../home/SectionTitle";
import HeaderText from "../home/HeaderText";

import bubble from "@/public/images/About/bubble.svg"
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";

export default function Request(){
    const router = useRouter()
    const { t } = useTranslation("common");
    return(<div className="flex flex-col py-5 items-center justify-center gap-5 w-full md:px-10 lg:px-30 xl:px-50 px-5">
                
                <div className="flex flex-col gap-1 w-full items-center">
                    <Title title={t("about.request")} bgColor="white"/>
                    <div className="flex flex-row gap-3 items-center justify-between w-full lg:w-[80%] xl:w-[50%] md:w-[80%]">
                        <Image src={bubble} alt=""/>
                        <HeaderText text={t("about.requestNow")} color="white"/>
                        <Image src={bubble} alt=""/>
                    </div>
                </div>
                <p className="text-white text-btn text-center lg:w-[40%] md:w-[80%]">{t("about.requestText")}</p>

                <div
                    className="bg-blue-100 font-[500] text-blue-1100 font-btn px-10 py-3 rounded-full cursor-pointer hover:bg-white"
                    onClick={() => router.push("/request-medication")}
                >
                    {t("about.request")}
                </div>
            </div>)
}
