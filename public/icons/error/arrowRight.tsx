import type { SVGProps } from "react";

export default function ArrowRight({className, ...props}: SVGProps<SVGSVGElement>){

return(
    <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" {...props}>
        <g clipPath="url(#clip0_2275_921)">
            <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13 18L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M13 6L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
        <defs>
            <clipPath id="clip0_2275_921">
                <rect width="24" height="24" fill="currentColor"/>
            </clipPath>
        </defs>
    </svg>
)}
