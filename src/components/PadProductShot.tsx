/**
 * "Product photo" look for a pad design: the pad tilted in 3D like it's lying on a table,
 * with a rolled-up pad in front of it. Everything is CSS/SVG, so it works for any design image.
 */

import { useId } from "react";

interface Props {
  image: string;
  alt: string;
  className?: string;
}

const PadProductShot = ({ image, alt, className = "" }: Props) => {
  const uid = useId().replace(/:/g, "");
  const bodyId = `padRollBody${uid}`;
  const shadowId = `padRollShadow${uid}`;
  return (
    <div
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{
        // soft spotlight on the site's dark background, so the black roll is still visible
        background:
          "radial-gradient(ellipse 80% 70% at 50% 40%, hsl(0 0% 16%) 0%, hsl(0 0% 9%) 60%, hsl(0 0% 6%) 100%)",
        perspective: "900px",
      }}
    >
      {/* ── The pad, tilted ── */}
      <div
        className="absolute transition-transform duration-500 group-hover:[transform:rotateX(14deg)_rotateY(-8deg)_rotateZ(-2deg)_scale(1.03)]"
        style={{
          left: "11%",
          top: "2%",
          width: "78%",
          aspectRatio: "2 / 1",
          transform: "rotateX(22deg) rotateY(-14deg) rotateZ(-3deg)",
          transformOrigin: "50% 60%",
          transformStyle: "preserve-3d",
        }}
      >
        {/* thickness: a dark copy just under the pad */}
        <div
          className="absolute inset-0"
          style={{ borderRadius: "4%/8%", background: "#0c0c0c", transform: "translateY(3px)" }}
        />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            borderRadius: "4%/8%",
            boxShadow: "0 18px 28px rgba(0,0,0,0.55), 0 6px 10px rgba(0,0,0,0.4)",
          }}
        >
          <img src={image} alt={alt} loading="lazy" className="w-full h-full object-cover" />
          {/* light falling on the pad from above-left */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(120deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0) 40%, rgba(0,0,0,0.18) 100%)",
            }}
          />
          {/* stitched edge */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ borderRadius: "4%/8%", boxShadow: "inset 0 0 0 1.5px rgba(10,10,10,0.85)" }}
          />
        </div>
      </div>

      {/* ── Rolled-up pad in front ── */}
      <svg
        className="absolute pointer-events-none"
        style={{ left: "21%", bottom: "3%", width: "58%" }}
        viewBox="0 0 400 70"
        aria-hidden="true"
      >
        <defs>
          {/* cylinder shading: light on top, dark in the middle, a little light at the bottom */}
          <linearGradient id={bodyId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3a3a3a" />
            <stop offset="0.25" stopColor="#1a1a1a" />
            <stop offset="0.7" stopColor="#050505" />
            <stop offset="1" stopColor="#151515" />
          </linearGradient>
          <radialGradient id={shadowId} cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="rgba(0,0,0,0.7)" />
            <stop offset="1" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>
        {/* shadow on the table */}
        <ellipse cx="200" cy="62" rx="205" ry="8" fill={`url(#${shadowId})`} />
        {/* the flat end that is still unrolled */}
        <path d="M6 44 L300 44 L300 60 L14 60 Q4 60 4 52 Z" fill="#0b0b0b" stroke="#262626" strokeWidth="1" />
        {/* the roll */}
        <rect x="20" y="8" width="352" height="44" rx="22" fill={`url(#${bodyId})`} />
        {/* the spiral at the end of the roll */}
        <ellipse cx="370" cy="30" rx="15" ry="22" fill="#0a0a0a" stroke="#2c2c2c" strokeWidth="1.5" />
        <ellipse cx="371" cy="31" rx="10" ry="15" fill="none" stroke="#262626" strokeWidth="1.2" />
        <ellipse cx="372" cy="32" rx="5" ry="8" fill="none" stroke="#202020" strokeWidth="1" />
      </svg>
    </div>
  );
};

export default PadProductShot;
