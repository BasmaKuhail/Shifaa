import { IconImage as Image, type ImageSource } from "@/components/home/Icon";

export default function Text({icon, title, text}: {icon:ImageSource, title:string, text:string}){
    return(
        <div className="flex flex-col gap-5 lg:gap-2 md:gap-2 items-center">
            <nav dir="rtl" className="flex flex-col lg:flex-row md:flex-row gap-2 items-center justify-center">
                <Image src={icon} alt=""/>
                <p className="font-semibold text-21px bg-gradient-to-r from-[#329CCB] to-[#668DCA] bg-clip-text text-transparent">{title}</p>
            </nav>
            
            <p className="text-center text-btn font-[500]">{text}</p>
        </div>
    )
}
