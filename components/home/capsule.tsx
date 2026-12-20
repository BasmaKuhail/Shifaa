// Shifaa capsule hover (React + Vite)

// Put Shifaa-Capsule-Hover.svg next to this component. The SVG already includes the hover styles and disables the motion when the visitor prefers reduced motion. It works with mouse/trackpad hover and stays still on touch.

import { memo } from 'react';
import capsuleSvg from './Shifaa-Capsule-Hover.svg?raw';
import './ShifaaCapsule.css';

export const ShifaaCapsule = memo(function ShifaaCapsule() {
  return (
    <div
      className="shifaa-capsule-art"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: capsuleSvg }}
    />
  );
});


// Import as ?raw only for a trusted local SVG. Use one inline instance of this file on the page so the SVG's internal IDs stay unique. If the illustration carries meaning not given elsewhere on the page, use role="img" and an aria-label on the wrapper instead of aria-hidden.

// The stylesheet in the SVG targets .shifaa-beads--back, .shifaa-beads--middle, and .shifaa-beads--front. Change those three translate() values to adjust the motion. Each of the 36 beads also has a data-bead attribute. The right shell and loose beads are not animated.

// Plain HTML: paste the <svg> markup into the page instead of using <img>. A page's CSS can't target the bead groups inside an <img>, and the image does not respond to internal hover. For a static image, use Shifaa-Capsule.svg, which keeps the original bead shading closer.
