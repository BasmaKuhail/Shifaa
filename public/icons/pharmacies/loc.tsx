import type { SVGProps } from "react";

export default function Loc({ className, ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg width={15} height={21} viewBox="0 0 15 21" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
            <path d="M7.5 0C12 0 15 3 15 7.5C15 12 10.5 16.5 7.5 21C4.5 16.5 0 12 0 7.5C0 3 3 0 7.5 0ZM7.5 3.75C6.50544 3.75 5.55161 4.14509 4.84835 4.84835C4.14509 5.55161 3.75 6.50544 3.75 7.5C3.75 8.49456 4.14509 9.44839 4.84835 10.1517C5.55161 10.8549 6.50544 11.25 7.5 11.25C8.49456 11.25 9.44839 10.8549 10.1517 10.1517C10.8549 9.44839 11.25 8.49456 11.25 7.5C11.25 6.50544 10.8549 5.55161 10.1517 4.84835C9.44839 4.14509 8.49456 3.75 7.5 3.75Z" fill="currentColor" />
        </svg>
    );
}
