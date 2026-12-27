import HeaderText from "../home/HeaderText";
import SubHeader from "../home/SubHeader";
import { useRouter } from "next/router";

type SearchTextProp ={
    titleBlack: string,
    titleBlue: string,
    sentence: string

}
export default function AboutText({titleBlack, titleBlue, sentence}: SearchTextProp){
    const isEnglish = useRouter().locale === "en";
    return(
        <div dir={isEnglish ? "ltr" : "rtl"} className="flex flex-col gap-2 items-center justify-center">
            
            <nav className="flex flex-row center gap-1">
                <HeaderText text={titleBlack} color="black"/>
                <HeaderText text={titleBlue} color="blue"/>
            </nav>
            <nav className="flex flex-row" >
                <SubHeader text={sentence} color="black"/>
            </nav>
            
            
        </div>
    )

}
