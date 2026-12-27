import heartBeat from "@/public/icons/heartBeat"

import { IconImage as Image } from "@/components/home/Icon";
import HeaderText from "../HeaderText";
import SubHeader from "../SubHeader";
import { useRouter } from "next/router";

type SearchTextProp ={
    intro: string,
    titleBlack: string,
    titleBlue: string,
    sentence: string

}
export default function SearchText({intro, titleBlack, titleBlue, sentence}: SearchTextProp){
    const isEnglish = useRouter().locale === "en";
    return(
        <div dir={isEnglish ? "ltr" : "rtl"} className="flex flex-col gap-2">
            <nav className="flex flex-row center gap-2 flex"> 
                <Image src={heartBeat}  alt="heart beat"/>
                <p className="text-black-500 lg:text-btn text-12px">{intro}</p>
            </nav>
            
            <nav className="flex flex-row flex-wrap center gap-1">
                <HeaderText text={titleBlack} color="black"/>
                <HeaderText text={titleBlue} color="blue"/>
            </nav>
            <nav className="flex flex-row" >
                <SubHeader text={sentence} color="black"/>
            </nav>
            
            
        </div>
    )

}
