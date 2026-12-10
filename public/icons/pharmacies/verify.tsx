import type { SVGProps } from "react";

export default function Verify({ className, ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg width={33} height={40} viewBox="0 0 33 40" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
            <path d="M12.8333 29.0909L5.5 21.8182L8.085 19.2545L12.8333 23.9455L24.915 11.9636L27.5 14.5455M16.5 0L0 7.27273V18.1818C0 28.2727 7.04 37.7091 16.5 40C25.96 37.7091 33 28.2727 33 18.1818V7.27273L16.5 0Z" fill="url(#shifaaIcon76_paint0_linear_2852_10595)" />
            <defs>
                <linearGradient id="shifaaIcon76_paint0_linear_2852_10595" x1={0} y1={20} x2={33} y2={20} gradientUnits="userSpaceOnUse">
                    <stop stopColor="#329CCB" />
                    <stop offset={1} stopColor="#668DCA" />
                </linearGradient>
            </defs>
        </svg>
    );
}
