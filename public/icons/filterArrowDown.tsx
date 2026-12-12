import type { SVGProps } from "react";

export default function FilterArrowDown({ className, ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg width={11} height={7} viewBox="0 0 11 7" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
            <path d="M0.530273 0.530273L5.03027 5.03027L9.53027 0.530273" stroke="currentColor" strokeWidth={1.5} />
        </svg>
    );
}
