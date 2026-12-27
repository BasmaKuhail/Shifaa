import { useTranslation } from "next-i18next";
import { IconImage as Image } from "@/components/home/Icon";
import { StaticImageData } from "next/image";
import Link from "next/link";
import bg from "@/public/images/errors/bg.svg"
import arrow from "@/public/icons/error/arrowRight"
export default function ErrorContatiner ({image, title, message}:{image:StaticImageData, title:string, message:string}){
  const { t } = useTranslation("common");
    return(
        <div  className="flex flex-col items-center justify-start w-full min-h-screen  md:p-0">
            <Image src={image} alt="Error"/>
            {/* <Image src={bg} alt="Error Background" className="absolute inset-0 z-[-1] h-full"/> */}
            <div className="flex flex-col gap-1 items-center justify-center">
                <p className="font-bold text-24px lg:text-47px text-center">{title}</p>
                <p className="font-[500] text-inpt lg:text-21px text-center">{message}</p>
            </div>

            <Link
                href="/"
                className=" inline-block rounded-full bg-blue-1000 text-btn px-4 py-2 md:px-6 md:py-3 text-white mt-5 hover:bg-blue-500 transition ease-out"
            >
                <div className="flex flex-row gap-2 items-center">
                    {t("accountFlows.backHomeShort")}
                    <Image src={arrow} alt="" className="rotate-180"/>
                </div>

            </Link>
        </div>
    )
}