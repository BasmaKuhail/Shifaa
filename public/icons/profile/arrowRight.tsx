import type { SVGProps } from "react";

export default function ArrowRight({ className, ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg width={8} height={14} viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
            <path d="M0.75 12.75L6.75 6.75L0.75 0.75" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
