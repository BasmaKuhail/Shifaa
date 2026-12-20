"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useAnimate } from "framer-motion";
import CapsuleHover from "/images/Shifaa-Capsule-Hover.svg";


const svgUrl = CapsuleHover;
const layers = [
  [".shifaa-beads--back", -3, 3],
  [".shifaa-beads--middle", 4, -5],
  [".shifaa-beads--front", 7, -7],
] as const;

export default function ShifaaCapsule() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const artwork = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const request = new AbortController();
    async function loadArtwork() {
      const response = await fetch(svgUrl, { signal: request.signal });
      if (!response.ok) throw new Error(`SVG request failed: ${response.status}`);
      // Only inline the trusted SVG shipped with this project.
      const svg = new DOMParser().parseFromString(await response.text(), "image/svg+xml");
      if (svg.documentElement.localName !== "svg" || svg.querySelector("parsererror")) {
        throw new Error("The capsule file is not valid SVG.");
      }
      if (request.signal.aborted || !artwork.current) return;
      // Motion replaces the SVG's built-in hover CSS; keep the art and clips intact.
      svg.querySelector("style")?.remove();
      artwork.current.replaceChildren(document.importNode(svg.documentElement, true));
      setReady(true);
    }
    loadArtwork().catch((error) => {
      if (!request.signal.aborted) console.error("Couldn't load the Shifaa capsule", error);
    });
    return () => request.abort();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const preference = window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
    function update() {
      const allowed = preference.matches;
      const drift = allowed && hovered;
      for (const [selector, x, y] of layers) {
        animate(selector, { x: drift ? x : 0, y: drift ? y : 0 }, {
          duration: allowed ? 0.42 : 0,
          ease: [0.2, 0.68, 0.3, 1.2],
        });
      }
    }
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, [animate, hovered, ready]);

  return (
    <motion.div
      ref={scope}
      aria-hidden="true"
      className="aspect-[8/5] w-full"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <div ref={artwork} className="w-full [&>svg]:block [&>svg]:h-auto [&>svg]:w-full" />
    </motion.div>
  );
}
