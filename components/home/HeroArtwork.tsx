import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import AnimatedCapsule from "./AnimatedCapsule";

type HeroArtworkProps = {
    isHovered: boolean;
    mirrored: boolean;
};

const bubbles = [
    { src: "/images/HomeHero/bubble1.svg", left: "32.8%", top: "57.5%", width: "31%", imageWidth: 287, imageHeight: 287, x: 8, y: -10, duration: 4 },
    { src: "/images/HomeHero/bubble3.svg", left: "76.2%", top: "75.2%", width: "18.5%", imageWidth: 132, imageHeight: 132, x: -6, y: -8, duration: 3.5 },
    { src: "/images/HomeHero/bubble2.svg", left: "91%", top: "82%", width: "17.2%", imageWidth: 138, imageHeight: 139, x: 6, y: -7, duration: 4.5 },
];

export default function HeroArtwork({ isHovered, mirrored }: HeroArtworkProps) {
    const reduceMotion = useReducedMotion();
    const active = isHovered && !reduceMotion;

    return (
        <div className="relative aspect-[2703/2504] w-[611px] max-w-full overflow-hidden">
            <div className="absolute left-[-34%] top-[-10%] aspect-[1130.73/949.34] w-[120%]">
                {bubbles.map((bubble) => (
                    <motion.div
                        key={bubble.src}
                        className="absolute pointer-events-none"
                        style={{ left: bubble.left, top: bubble.top, width: bubble.width }}
                        initial={false}
                        animate={active ? { x: [0, bubble.x, 0, -bubble.x, 0], y: [0, bubble.y, 0] } : { x: 0, y: 0 }}
                        transition={active ? { duration: bubble.duration, ease: "easeInOut", repeat: Infinity } : { duration: 0.45, ease: "easeOut" }}
                    >
                        <Image src={bubble.src} alt="" width={bubble.imageWidth} height={bubble.imageHeight} className="block h-auto w-full" />
                    </motion.div>
                ))}
                <Image
                    src="/images/HomeHero/bg.svg?v=5"
                    alt=""
                    width={1131}
                    height={949}
                    className="relative block h-auto w-full"
                    loading="eager"
                    fetchPriority="high"
                />
                <div className={`pointer-events-none absolute top-[18%] w-[73%] ${mirrored ? "left-[26.5%] -rotate-[5deg]" : "left-[18.5%] rotate-[5deg]"}`}>
                    <AnimatedCapsule isHovered={isHovered} className="block w-full -scale-y-100" />
                </div>
            </div>
        </div>
    );
}
