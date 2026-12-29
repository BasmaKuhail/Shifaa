import HeaderText from "../HeaderText"
import Title from "../SectionTitle"
import GradientBrn from "../GradiantBtn"
import Image, { StaticImageData } from "next/image";
import { motion } from "framer-motion";
import { useRouter } from "next/router";

type textSecProps ={
    secTitle: string,
    header: { text: string; color: string }[],
    paragraphText:string,
    button: {btnText: string, onClick: () => void},
    image:StaticImageData,
    dir:string,
    inlineHeader?: boolean
}
export default function TextSec({secTitle, header, paragraphText, button, image,dir, inlineHeader = false}:textSecProps){
    const isEnglish = useRouter().locale === "en";
    const desktopLayoutDirection =
        dir === "rtl" ? "lg:flex-row-reverse" : "lg:flex-row";

    return(
        <motion.div
            dir={isEnglish ? "ltr" : "rtl"}
            className={`
                flex flex-col
                ${desktopLayoutDirection}
                items-stretch justify-between
                gap-8 mb-20
            `}
            initial={{
                opacity: 0,
                x: dir === "ltr" ? 60 : -60,
            }}
            whileInView={{
                opacity: 1,
                x: 0,
            }}
            transition={{
                duration: 0.8,
                ease: "easeOut",
                delay: 0.2,
            }}
            viewport={{ once: true }}
        >
            <div className="hidden lg:block lg:w-[50%] xl:w-[45%]">
                <Image  className="w-full h-full object-cover rounded-[10px]" src={image} alt="image" />
            </div>
            
            <div dir={isEnglish ? "ltr" : "rtl"} className="flex flex-col gap-4 lg:gap-7 lg:w-[50%] xl:w-[45%]  w-full">
                <Title title={secTitle} bgColor="blue"/>
                {inlineHeader ? (
                    <p className="font-bold text-lg lg:text-47px md:text-47px text-start">
                        {header.map((item, index) => (
                            <span key={index} className={item.color === "blue" ? "bg-gradient-to-r from-[#329CCB] to-[#668DCA] bg-clip-text text-transparent" : undefined}>
                                {index > 0 && " "}{item.text}
                            </span>
                        ))}
                    </p>
                ) : (
                    <nav className="flex lg:flex-col xl:flex-row gap-1">
                        {header?.map((item, index) => <HeaderText key={index} text={item.text} color={item.color}/>)}
                    </nav>
                )}
                <div className="lg:hidden">
                    <Image className="rounded-[10px]" src={image} alt="image" width={570}/>
                </div>
                <p className="text-btn font-medium">{paragraphText}</p>
                <div className="h-[51px]">
                    <GradientBrn text={button.btnText} onClick={button.onClick} px={10}/>
                </div>
            </div>
        
        </motion.div>
    )
}
