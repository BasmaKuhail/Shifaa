import type { SVGProps } from "react";

export default function BurgerMenu({ className, ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg width={24} height={14} viewBox="0 0 24 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
            <path d="M2.11523 1H21.2549" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
            <path d="M2.11523 7H21.2549" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
            <path d="M2.11523 13H21.2549" stroke="currentColor" strokeWidth={2} strokeLinecap="round" />
        </svg>
    );
}
