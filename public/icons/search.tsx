import type { SVGProps } from "react";

export default function Search({ className, ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg width={17} height={17} viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
            <path d="M0.833008 15.8334L4.45801 12.2084M2.49967 7.50004C2.49967 11.1819 5.48444 14.1667 9.16634 14.1667C12.8482 14.1667 15.833 11.1819 15.833 7.50004C15.833 3.81814 12.8482 0.833374 9.16634 0.833374C5.48444 0.833374 2.49967 3.81814 2.49967 7.50004Z" stroke="currentColor" strokeWidth={1.66667} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
