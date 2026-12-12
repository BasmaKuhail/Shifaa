import type { SVGProps } from "react";

export default function Location({ className, ...props }: SVGProps<SVGSVGElement>) {
    return (
        <svg width={13} height={19} viewBox="0 0 13 19" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} {...props}>
            <path d="M6.5 0C10.4 0 13 2.71429 13 6.78571C13 10.8571 9.1 14.9286 6.5 19C3.9 14.9286 0 10.8571 0 6.78571C0 2.71429 2.6 0 6.5 0ZM6.5 3.39286C5.63805 3.39286 4.8114 3.75032 4.2019 4.3866C3.59241 5.02289 3.25 5.88587 3.25 6.78571C3.25 7.68556 3.59241 8.54854 4.2019 9.18483C4.8114 9.82111 5.63805 10.1786 6.5 10.1786C7.36195 10.1786 8.1886 9.82111 8.7981 9.18483C9.40759 8.54854 9.75 7.68556 9.75 6.78571C9.75 5.88587 9.40759 5.02289 8.7981 4.3866C8.1886 3.75032 7.36195 3.39286 6.5 3.39286Z" fill="currentColor" />
        </svg>
    );
}
