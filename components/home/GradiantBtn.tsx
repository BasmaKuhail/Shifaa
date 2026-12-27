import { IconImage as Image } from "@/components/home/Icon";
import { StaticImageData} from "next/image";
import arrowRight from "@/public/icons/error/arrowRight"
type gradProps = {
    text?: string;
    ariaLabel?: string;
    image?: boolean;
    onClick: () => void;
    px:number;
    rounded?:string;
    w?:string
}
export default function GradientBtn({text,image, ariaLabel, onClick,px, rounded="30", w="fit"}:gradProps){
    return(
        <button
            type="button"
            aria-label={ariaLabel}
            style={{ borderRadius: `${rounded}px` }}
            className=
            {`flex items-center text-center justify-center
                h-full
                w-${w}
                py-2
                px-${px}
                rounded-${rounded}
                bg-gradient-to-r
                from-[#329CCB]
                to-[#668DCA]
                flex                    
                items-center
                justify-center
                text-white
                cursor-pointer
                text-inpt
                lg:text-btn
                md:text-btn
                
                hover:bg-gradient-to-r
                hover:from-[#329CCB]
                hover:to-[#668DCA]`}
                
                onClick={onClick}>
                {image ? (
                    <Image alt="send" src={arrowRight} className="rotate-180"/>
                ) : (
                    text
                )}
        </button>
    )
}
