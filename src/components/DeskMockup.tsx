import React from "react";
import deskScene from "@/assets/mockup-desk-scene.jpg";
import keyboardImg from "@/assets/keyboard-overlay.png";
import mouseImg from "@/assets/mouse-overlay.png";

/**
 * Cinematic top-down desk mockup.
 * Scene is slightly pulled back (~25cm margin) so you see a bit of room around the desk.
 * All proportions based on real cm measurements mapped to the visible scene area.
 */

// Scene = desk + ~25cm margin horizontally, ~15cm vertically
const SCENE_W_CM = 190;
const SCENE_H_CM = 120;
const DESK_W_CM = 140;
const DESK_H_CM = 90;

const cmToW = (cm: number) => (cm / SCENE_W_CM) * 100;
const cmToH = (cm: number) => (cm / SCENE_H_CM) * 100;

// Desk offset within scene (centered)
const DESK_LEFT = cmToW((SCENE_W_CM - DESK_W_CM) / 2);
const DESK_TOP = cmToH((SCENE_H_CM - DESK_H_CM) / 2);

interface PadSpec {
  widthPct: number;
  depthPct: number;
}

const PAD_SPECS: Record<string, PadSpec> = {
  "80x30": { widthPct: cmToW(80), depthPct: cmToH(30) },
  "60x30": { widthPct: cmToW(60), depthPct: cmToH(30) },
  "22.5x18.5": { widthPct: cmToW(22.5), depthPct: cmToH(18.5) },
};

// Real accessory sizes
const KB_W = cmToW(76);
const KB_H = cmToH(30);
const MOUSE_W = cmToW(14);
const MOUSE_H = cmToH(24);

function parseSizeKey(sizeLabel: string): string {
  const match = sizeLabel.match(/([\d.]+x[\d.]+)/);
  return match ? match[1] : "60x30";
}

interface Props {
  designImage: string;
  designTitle: string;
  sizeLabel?: string;
  overlayText?: string;
  overlayFont?: string;
  overlayAlign?: "left" | "center" | "right";
}

const DeskMockup = ({
  designImage,
  designTitle,
  sizeLabel = "L 60x30",
  overlayText,
  overlayFont,
  overlayAlign = "center",
}: Props) => {
  const sizeKey = parseSizeKey(sizeLabel);
  const pad = PAD_SPECS[sizeKey] ?? PAD_SPECS["60x30"];
  const isMedium = sizeKey === "22.5x18.5";
  const isXL = sizeKey === "80x30";

  const padW = pad.widthPct;
  const padH = pad.depthPct;
  const deskCenterX = DESK_LEFT + cmToW(DESK_W_CM) / 2;
  const deskCenterY = DESK_TOP + cmToH(DESK_H_CM) / 2;
  const padLeft = deskCenterX - padW / 2;
  const padTop = deskCenterY - padH / 2 + 5;

  // M: no keyboard. L/XL: keyboard centered on pad, mouse to its right on pad.
  const showKeyboard = !isMedium;
  // Keyboard centered-left on pad
  const kbLeft = isXL
    ? padLeft + (padW - KB_W) / 2 - 3
    : padLeft + (padW - KB_W) / 2 - MOUSE_W / 2;
  const kbTop = padTop + (padH - KB_H) / 2;

  // Mouse: always on the pad. For L/XL placed on right edge of pad, next to keyboard.
  const mouseLeft = isMedium
    ? padLeft + (padW - MOUSE_W) / 2
    : padLeft + padW - MOUSE_W - 1;
  const mouseTop = padTop + (padH - MOUSE_H) / 2;

  const textAlignStyle: Record<string, React.CSSProperties> = {
    left: { textAlign: "left", left: "8%", right: "auto", transform: "none" },
    center: { textAlign: "center", left: "50%", right: "auto", transform: "translateX(-50%)" },
    right: { textAlign: "right", right: "8%", left: "auto", transform: "none" },
  };

  return (
    <div
      className="relative w-full rounded-xl border border-border/50"
      style={{ aspectRatio: "190 / 120", overflow: "hidden" }}
    >
      {/* Background desk scene with monitor */}
      <img
        src={deskScene}
        alt="Gaming desk setup"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "brightness(1.15)" }}
      />

      {/* Cinematic vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, transparent 45%, rgba(0,0,0,0.35) 100%)",
        }}
      />

      {/* ── Pad shadow (desk surface) ──
          A pad is only ~4mm thick, so its shadow is tight and close, not a big floating blur. */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: `${padTop + 0.6}%`,
          left: `${padLeft + 0.3}%`,
          width: `${padW}%`,
          height: `${padH}%`,
          background: "rgba(0,0,0,0.55)",
          filter: "blur(6px)",
          borderRadius: "6px",
        }}
      />

      {/* ── Mousepad surface ── */}
      <div
        className="absolute"
        style={{
          top: `${padTop}%`,
          left: `${padLeft}%`,
          width: `${padW}%`,
          height: `${padH}%`,
        }}
      >
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 overflow-hidden"
            style={{
              borderRadius: "6px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.6), 0 4px 14px rgba(0,0,0,0.35)",
            }}
          >
            <img
              src={designImage}
              alt={designTitle}
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Room lighting: the room is dark, so the pad is dimmer away from the monitor */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.16) 60%, rgba(0,0,0,0.3) 100%)",
              }}
            />

            {/* RGB light spill from the LED strip behind the desk (turquoise left, purple right) */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                mixBlendMode: "screen",
                background:
                  "radial-gradient(ellipse 70% 90% at 0% 0%, rgba(0,225,255,0.22), transparent 70%), radial-gradient(ellipse 70% 90% at 100% 0%, rgba(190,60,255,0.22), transparent 70%)",
              }}
            />

            {/* Soft glow from the monitor, top centre */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "radial-gradient(ellipse 60% 70% at 50% -10%, rgba(255,255,255,0.10), transparent 70%)",
              }}
            />

            {/* Cloth texture: very fine noise so the pad looks like fabric, not a screen */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                opacity: 0.18,
                mixBlendMode: "overlay",
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.2' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)'/%3E%3C/svg%3E")`,
              }}
            />

            {/* Stitched edge: the thin dark rim gaming pads have all around */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                borderRadius: "6px",
                boxShadow: "inset 0 0 0 2px rgba(12,12,14,0.9), inset 0 0 0 3px rgba(255,255,255,0.06)",
              }}
            />

            {/* Text overlay */}
            {overlayText && (
              <div
                className="absolute bottom-[14%] font-bold px-3 py-1 rounded-md"
                style={{
                  fontSize: "clamp(0.5rem, 1.5vw, 1rem)",
                  fontFamily: overlayFont || "inherit",
                  color: "hsl(var(--primary))",
                  backgroundColor: "rgba(0,0,0,0.65)",
                  textShadow: "0 0 8px hsl(var(--primary) / 0.6)",
                  maxWidth: "90%",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  ...textAlignStyle[overlayAlign],
                }}
              >
                {overlayText}
              </div>
            )}
          </div>

        </div>
      </div>

      {/* ── Keyboard shadow (on pad) ── */}
      {showKeyboard && (
        <div
          className="absolute pointer-events-none"
          style={{
            top: `${kbTop + 2.5}%`,
            left: `${kbLeft + 0.8}%`,
            width: `${KB_W}%`,
            height: `${KB_H}%`,
            background: "rgba(0,0,0,0.45)",
            filter: "blur(12px)",
            borderRadius: "6px",
          }}
        />
      )}

      {/* ── Keyboard ── */}
      {showKeyboard && (
        <div
          className="absolute pointer-events-none"
          style={{
            top: `${kbTop}%`,
            left: `${kbLeft}%`,
            width: `${KB_W}%`,
            height: `${KB_H}%`,
          }}
        >
          <img
            src={keyboardImg}
            alt="RGB mechanical keyboard"
            className="w-full h-full object-contain"
            style={{ filter: "brightness(0.85) drop-shadow(0 3px 6px rgba(0,0,0,0.7))" }}
          />
        </div>
      )}

      {/* ── Mouse shadow (on pad) ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: `${mouseTop + 2}%`,
          left: `${mouseLeft + 0.5}%`,
          width: `${MOUSE_W}%`,
          height: `${MOUSE_H}%`,
          background: "rgba(0,0,0,0.4)",
          filter: "blur(10px)",
          borderRadius: "50%",
        }}
      />

      {/* ── Mouse ── */}
      <div
        className="absolute pointer-events-none"
        style={{
          top: `${mouseTop}%`,
          left: `${mouseLeft}%`,
          width: `${MOUSE_W}%`,
          height: `${MOUSE_H}%`,
        }}
      >
        <img
          src={mouseImg}
          alt="Gaming mouse"
          className="w-full h-full object-contain"
          style={{ filter: "brightness(0.85) drop-shadow(0 2px 5px rgba(0,0,0,0.7))" }}
        />
      </div>

      {/* Size badge */}
      <div className="absolute top-3 right-3 bg-background/70 backdrop-blur-sm text-primary text-xs font-bold px-2 py-1 rounded-md border border-primary/30">
        {sizeKey} cm
      </div>
    </div>
  );
};

export default DeskMockup;
