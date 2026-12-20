"use client";

import { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Bubble = {
    x: number;
    y: number;
    r: number;
    tone: "blue" | "pearl";
};

type AnimatedCapsuleProps = {
    isHovered: boolean;
    className?: string;
};

const insideBubbles: Bubble[] = [
    { x: -179, y: -26, r: 17, tone: "blue" },
    { x: -148, y: -40, r: 18, tone: "pearl" },
    { x: -111, y: -44, r: 20, tone: "blue" },
    { x: -74, y: -41, r: 17, tone: "blue" },
    { x: -40, y: -37, r: 18, tone: "pearl" },
    { x: -197, y: 4, r: 18, tone: "pearl" },
    { x: -166, y: 1, r: 20, tone: "blue" },
    { x: -129, y: -8, r: 18, tone: "blue" },
    { x: -96, y: 0, r: 19, tone: "pearl" },
    { x: -61, y: -5, r: 20, tone: "blue" },
    { x: -27, y: 0, r: 17, tone: "blue" },
    { x: -180, y: 36, r: 19, tone: "blue" },
    { x: -146, y: 31, r: 17, tone: "blue" },
    { x: -113, y: 34, r: 21, tone: "pearl" },
    { x: -75, y: 36, r: 18, tone: "blue" },
    { x: -42, y: 34, r: 20, tone: "pearl" },
];

const floatingBubbles: Bubble[] = [
    { x: 366, y: 241, r: 23, tone: "pearl" },
    { x: 475, y: 174, r: 20, tone: "pearl" },
    { x: 400, y: 253, r: 23, tone: "blue" },
    { x: 440, y: 250, r: 16, tone: "pearl" },
    { x: 345, y: 201, r: 35, tone: "blue" },
    { x: 395, y: 166, r: 26, tone: "blue" },
    { x: 438, y: 202, r: 35, tone: "blue" },
];

const glassBody =
    "M 0 -81 H -151 A 81 81 0 0 0 -151 81 H 0 C 13 63 13 -63 0 -81 Z";

function AnimatedBubble({
    bubble,
    index,
    active,
    prefix,
    inside,
}: {
    bubble: Bubble;
    index: number;
    active: boolean;
    prefix: string;
    inside: boolean;
}) {
    const direction = index % 2 === 0 ? 1 : -1;
    const distance = inside ? 2.5 + (index % 3) : 5 + (index % 3) * 2;
    const duration = 3.1 + (index % 5) * 0.38;

    return (
        <motion.g
            initial={false}
            animate={
                active
                    ? {
                          x: [0, direction * distance, 0, -direction * distance, 0],
                          y: [0, -distance * 0.7, -distance, -distance * 0.4, 0],
                      }
                    : { x: 0, y: 0 }
            }
            transition={
                active
                    ? { duration, ease: "easeInOut", repeat: Infinity }
                    : { duration: 0.45, ease: "easeOut" }
            }
        >
            <circle
                cx={bubble.x}
                cy={bubble.y}
                r={bubble.r}
                fill={`url(#${prefix}-${bubble.tone})`}
            />
            <ellipse
                cx={bubble.x - bubble.r * 0.28}
                cy={bubble.y - bubble.r * 0.57}
                rx={bubble.r * 0.38}
                ry={bubble.r * 0.14}
                transform={`rotate(-20 ${bubble.x - bubble.r * 0.28} ${bubble.y - bubble.r * 0.57})`}
                fill="#ffffff"
                opacity={bubble.tone === "blue" ? 0.18 : 0.26}
            />
        </motion.g>
    );
}

export default function AnimatedCapsule({
    isHovered,
    className = "",
}: AnimatedCapsuleProps) {
    const prefix = `shifaa-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
    const reduceMotion = useReducedMotion();
    const active = isHovered && !reduceMotion;

    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 700 480"
            preserveAspectRatio="xMidYMid meet"
            className={className}
            aria-hidden="true"
            data-hovered={isHovered}
        >
            <defs>
                <radialGradient id={`${prefix}-blue`} cx="29%" cy="20%" r="88%">
                    <stop offset="0%" stopColor="#CAE5F0" />
                    <stop offset="30%" stopColor="#C4E1ED" />
                    <stop offset="55%" stopColor="#B2D6EA" />
                    <stop offset="78%" stopColor="#7CCBEF" />
                    <stop offset="92%" stopColor="#6ABBE6" />
                    <stop offset="100%" stopColor="#2688E5" />
                </radialGradient>

                <radialGradient id={`${prefix}-pearl`} cx="29%" cy="16%" r="89%">
                    <stop offset="0%" stopColor="#ffffff" />
                    <stop offset="32%" stopColor="#e9eff4" />
                    <stop offset="68%" stopColor="#d2dce7" />
                    <stop offset="89%" stopColor="#a7b8cb" />
                    <stop offset="100%" stopColor="#e3edf4" />
                </radialGradient>

                <linearGradient id={`${prefix}-glass-back`} x1="0" x2="0.25" y1="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.68" />
                    <stop offset="42%" stopColor="#e6f4fb" stopOpacity="0.25" />
                    <stop offset="76%" stopColor="#e1eef4" stopOpacity="0.38" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.76" />
                </linearGradient>

                <linearGradient id={`${prefix}-glass-front`} x1="0" x2="0.1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                    <stop offset="20%" stopColor="#ffffff" stopOpacity="0.08" />
                    <stop offset="58%" stopColor="#f2fbff" stopOpacity="0.025" />
                    <stop offset="84%" stopColor="#e0f0f8" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0.61" />
                </linearGradient>

                <linearGradient id={`${prefix}-glass-edge`} x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
                    <stop offset="40%" stopColor="#b6cfdc" stopOpacity="0.72" />
                    <stop offset="77%" stopColor="#f9feff" stopOpacity="0.95" />
                    <stop offset="100%" stopColor="#a5bbc9" stopOpacity="0.7" />
                </linearGradient>

                <linearGradient id={`${prefix}-cap`} x1="0.16" x2="0.72" y1="0" y2="1">
                    <stop offset="0%" stopColor="#BADCF1" />
                    <stop offset="13%" stopColor="#B4D8ED" />
                    <stop offset="33%" stopColor="#ABD4ED" />
                    <stop offset="66%" stopColor="#A0CEE9" />
                    <stop offset="87%" stopColor="#7EBBE2" />
                    <stop offset="100%" stopColor="#BDD8EB" />
                </linearGradient>

                <radialGradient id={`${prefix}-cap-light`} cx="68%" cy="3%" r="83%">
                    <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.4} />
                    <stop offset="45%" stopColor="#FFFFFF" stopOpacity={0.08} />
                    <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
                </radialGradient>

                <linearGradient id={`${prefix}-cavity`} x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#356fa8" />
                    <stop offset="42%" stopColor="#5f9bd2" />
                    <stop offset="100%" stopColor="#bedbef" />
                </linearGradient>

                <linearGradient id={`${prefix}-rim`} x1="0" x2="0.5" y1="0" y2="1">
                    <stop offset="0%" stopColor="#f1fbff" />
                    <stop offset="40%" stopColor="#83b7de" />
                    <stop offset="100%" stopColor="#d6edf8" />
                </linearGradient>

                <clipPath id={`${prefix}-inside`}>
                    <path d="M -9 -71 H -151 A 71 71 0 0 0 -151 71 H -9 Z" />
                </clipPath>
            </defs>

            {/* Back layer of the transparent capsule */}
            <g transform="translate(325 228) rotate(-25)">
                <path
                    d={glassBody}
                    fill={`url(#${prefix}-glass-back)`}
                    stroke={`url(#${prefix}-glass-edge)`}
                    strokeWidth={3}
                />
                <ellipse
                    cx={0}
                    cy={0}
                    rx={12}
                    ry={81}
                    fill="#d9e8ef"
                    fillOpacity={0.2}
                    stroke={`url(#${prefix}-glass-edge)`}
                    strokeWidth={2.5}
                />
            </g>

            {/* The opening of the blue cap, behind the floating spheres */}
            <g transform="translate(465 226) rotate(27)">
                <ellipse
                    cx={0}
                    cy={0}
                    rx={17}
                    ry={82}
                    fill={`url(#${prefix}-cavity)`}
                    stroke={`url(#${prefix}-rim)`}
                    strokeWidth={3}
                />
            </g>

            {/* Real, independent bubbles constrained inside the glass shell */}
            <g transform="translate(325 228) rotate(-25)">
                <g clipPath={`url(#${prefix}-inside)`}>
                    {insideBubbles.map((bubble, index) => (
                        <AnimatedBubble
                            key={index}
                            bubble={bubble}
                            index={index}
                            active={active}
                            prefix={prefix}
                            inside
                        />
                    ))}
                </g>

                {/* Front glass layer: preserves the illusion of depth */}
                <path
                    d={glassBody}
                    fill={`url(#${prefix}-glass-front)`}
                    stroke={`url(#${prefix}-glass-edge)`}
                    strokeWidth={2}
                />

                <path
                    d="M -160 -74 H -8"
                    stroke="#ffffff"
                    strokeOpacity={0.78}
                    strokeWidth={3.5}
                    strokeLinecap="round"
                    fill="none"
                />

                <path
                    d="M -215 -30 C -231 10 -209 56 -169 70 H -15"
                    stroke="#ffffff"
                    strokeOpacity={0.55}
                    strokeWidth={4}
                    strokeLinecap="round"
                    fill="none"
                />

                <ellipse
                    cx={0}
                    cy={0}
                    rx={11}
                    ry={79}
                    fill="none"
                    stroke={`url(#${prefix}-glass-edge)`}
                    strokeWidth={3}
                />
            </g>

            {/* Loose spheres: no baked-in copies underneath */}
            {floatingBubbles.map((bubble, index) => (
                <AnimatedBubble
                    key={index}
                    bubble={bubble}
                    index={index + insideBubbles.length}
                    active={active}
                    prefix={prefix}
                    inside={false}
                />
            ))}

            {/* Opaque cap occludes any bubbles passing behind its rim */}
            <g transform="translate(465 226) rotate(27)">
                <path
                    d="M 2 -82 H 155 A 82 82 0 0 1 155 82 H 2 Q 15 0 2 -82 Z"
                    fill={`url(#${prefix}-cap)`}
                    stroke="#d0e8f5"
                    strokeWidth={2}
                />
                <path
                    d="M 2 -82 H 155 A 82 82 0 0 1 155 82 H 2 Q 15 0 2 -82 Z"
                    fill={`url(#${prefix}-cap-light)`}
                />
                <path
                    d="M 4 -78 H 155 A 78 78 0 0 1 230 -23"
                    stroke="#ffffff"
                    strokeOpacity={0.68}
                    strokeWidth={3}
                    strokeLinecap="round"
                    fill="none"
                />
                <path
                    d="M 2 -82 Q 15 0 2 82"
                    stroke={`url(#${prefix}-rim)`}
                    strokeWidth={4}
                    fill="none"
                />
            </g>
        </svg>
    );
}
