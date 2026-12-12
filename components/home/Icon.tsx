import NextImage, { type ImageProps, type StaticImageData } from "next/image";
import type { ComponentType, SVGProps } from "react";

export type SvgIcon = ComponentType<SVGProps<SVGSVGElement>>;
export type ImageSource = string | StaticImageData | SvgIcon;

export function IconImage({ src, alt, width, height, className, style, onClick, ...props }: Omit<ImageProps, "src"> & { src: ImageSource }) {
    if (typeof src !== "function") {
        return <NextImage src={src} alt={alt} width={width} height={height} className={className} style={style} onClick={onClick} {...props} />;
    }

    const Svg = src;
    return <Svg {...(width != null ? { width } : {})} {...(height != null ? { height } : {})} className={className} style={width && !height ? { height: "auto", ...style } : style} onClick={onClick as SVGProps<SVGSVGElement>["onClick"]} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={!alt || undefined} />;
}

type iconProps = {
    icon: ImageSource,
    width: number,
    className?: string,
}
export default function Icon ({icon, width, className = ""}:iconProps){
    return(
        <div 
            className={`
                p-3
                aspect-square
                rounded-full 
                bg-gradient-to-r
                from-[#329CCB]
                to-[#668DCA]
                flex
                items-center
                justify-center
                text-white
                ${className}`}
        >
            <IconImage src={icon} alt="Icon" width={width}/>
        </div>
    )
}
