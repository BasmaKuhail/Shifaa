import type { SVGProps } from "react";

export default function Edit({ className, ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg width={19} height={19} viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
            <path d="M8.7002 1.4668H2.7002C1.59563 1.4668 0.700195 2.36223 0.700195 3.4668V15.4668C0.700195 16.5714 1.59563 17.4668 2.7002 17.4668H14.7002C15.8048 17.4668 16.7002 16.5714 16.7002 15.4668V9.4668M5.7002 12.4668V9.9668L14.4502 1.2168C15.1406 0.52644 16.2598 0.526441 16.9502 1.2168C17.6406 1.90715 17.6406 3.02644 16.9502 3.7168L12.2002 8.4668L8.2002 12.4668H5.7002Z" stroke="currentColor" strokeWidth={1.4} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
