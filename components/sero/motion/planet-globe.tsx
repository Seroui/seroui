"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion as m } from "motion/react";
import { Search, X } from "lucide-react";
import {
  ALL_GEO_CONTOURS,
  SL_PROVINCE_FLAG_STYLES,
  findGeoContour,
  type GeoContourEntry,
  type LkFillMode,
  type SLProvinceFlagEmblem,
  type SLProvinceFlagStyle,
} from "./geo-contours";
import { useStageActive } from "./shared";

const SHOWCASE_ROTATION_IDS = [
  "district-LK-21", // Kandy
  "district-LK-11", // Colombo
  "district-LK-31", // Galle
  "district-LK-41", // Jaffna
  "district-LK-91", // Ratnapura
  "district-LK-71", // Anuradhapura
  "district-LK-81", // Badulla
] as const;

/* ========================================================================== */
/* Bespoke SVG Flag Artwork Filled Inside Global Country Silhouettes          */
/* ========================================================================== */

function CountryFlagArtwork({
  flagId,
  active,
}: {
  flagId: string;
  active: boolean;
}) {
  switch (flagId) {
    case "usa":
      return (
        <g>
          <rect x="-40" y="-20" width="340" height="300" fill="#ffffff" />
          {[0, 1, 2, 3, 4, 5, 6].map((s) => (
            <m.rect
              key={s}
              x="-40"
              y={54 + s * 22}
              width="340"
              height="11"
              fill="#b22234"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5, delay: s * 0.045 }}
              style={{ transformOrigin: "left" }}
            />
          ))}
          <m.rect
            x="-20"
            y="45"
            width="136"
            height="82"
            fill="#3c3b6e"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.15 }}
          />
          {Array.from({ length: 15 }, (_, i) => {
            const col = i % 5;
            const row = Math.floor(i / 5);
            return (
              <m.circle
                key={i}
                cx={24 + col * 20 + (row % 2) * 6}
                cy={72 + row * 19}
                r="2.6"
                fill="#ffffff"
                animate={active ? { opacity: [0.65, 1, 0.65] } : undefined}
                transition={{
                  repeat: Infinity,
                  duration: 1.8,
                  delay: i * 0.1,
                }}
              />
            );
          })}
        </g>
      );

    case "europe":
      return (
        <g>
          <rect x="-40" y="-20" width="340" height="300" fill="#003399" />
          <m.g
            animate={active ? { rotate: 360 } : undefined}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            style={{ transformOrigin: "136px 128px" }}
          >
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * 30 * Math.PI) / 180;
              return (
                <circle
                  key={i}
                  cx={136 + Math.cos(a) * 52}
                  cy={128 + Math.sin(a) * 52}
                  r="4.5"
                  fill="#ffcc00"
                />
              );
            })}
          </m.g>
        </g>
      );

    case "japan":
      return (
        <g>
          <rect x="-40" y="-20" width="340" height="300" fill="#ffffff" />
          <m.circle
            cx="138"
            cy="132"
            r="48"
            fill="#bc002d"
            initial={{ scale: 0 }}
            animate={active ? { scale: [0.96, 1.06, 0.96] } : { scale: 1 }}
            transition={{
              scale: { repeat: Infinity, duration: 2.8, ease: "easeInOut" },
            }}
            style={{ transformOrigin: "138px 132px" }}
          />
        </g>
      );

    case "uk":
      return (
        <g>
          <rect x="-40" y="-20" width="340" height="300" fill="#012169" />
          <line x1="-20" y1="0" x2="280" y2="260" stroke="#ffffff" strokeWidth="28" />
          <line x1="280" y1="0" x2="-20" y2="260" stroke="#ffffff" strokeWidth="28" />
          <line x1="-20" y1="0" x2="280" y2="260" stroke="#c8102e" strokeWidth="14" />
          <line x1="280" y1="0" x2="-20" y2="260" stroke="#c8102e" strokeWidth="14" />
          <rect x="112" y="-20" width="44" height="300" fill="#ffffff" />
          <rect x="-40" y="106" width="340" height="44" fill="#ffffff" />
          <rect x="121" y="-20" width="26" height="300" fill="#c8102e" />
          <rect x="-40" y="115" width="340" height="26" fill="#c8102e" />
        </g>
      );

    case "india":
      return (
        <g>
          <m.rect
            x="-40"
            y="0"
            width="340"
            height="92"
            fill="#ff9933"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.45 }}
          />
          <rect x="-40" y="92" width="340" height="68" fill="#ffffff" />
          <m.rect
            x="-40"
            y="160"
            width="340"
            height="110"
            fill="#138808"
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          />
          {/* Rotating 24-Spoke Ashoka Chakra */}
          <m.g
            animate={active ? { rotate: 360 } : undefined}
            transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
            style={{ transformOrigin: "124px 126px" }}
          >
            <circle
              cx="124"
              cy="126"
              r="21"
              fill="none"
              stroke="#000080"
              strokeWidth="2.6"
            />
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * 30 * Math.PI) / 180;
              return (
                <line
                  key={i}
                  x1={124 - Math.cos(a) * 20}
                  y1={126 - Math.sin(a) * 20}
                  x2={124 + Math.cos(a) * 20}
                  y2={126 + Math.sin(a) * 20}
                  stroke="#000080"
                  strokeWidth="1.4"
                />
              );
            })}
          </m.g>
        </g>
      );

    case "australia":
    case "new-zealand": {
      const starFill = flagId === "new-zealand" ? "#cc142b" : "#ffffff";
      return (
        <g>
          <rect x="-40" y="-20" width="340" height="300" fill="#012169" />
          {/* Union Jack Canton */}
          <g>
            <rect x="10" y="34" width="108" height="72" fill="#012169" />
            <line x1="10" y1="34" x2="118" y2="106" stroke="#ffffff" strokeWidth="10" />
            <line x1="118" y1="34" x2="10" y2="106" stroke="#ffffff" strokeWidth="10" />
            <line x1="10" y1="34" x2="118" y2="106" stroke="#c8102e" strokeWidth="5" />
            <line x1="118" y1="34" x2="10" y2="106" stroke="#c8102e" strokeWidth="5" />
            <rect x="56" y="34" width="16" height="72" fill="#ffffff" />
            <rect x="10" y="62" width="108" height="16" fill="#ffffff" />
            <rect x="60" y="34" width="8" height="72" fill="#c8102e" />
            <rect x="10" y="66" width="108" height="8" fill="#c8102e" />
          </g>
          {/* Southern Cross Stars */}
          {[
            [176, 82, 5.5],
            [154, 114, 5],
            [196, 118, 5],
            [176, 158, 6],
            [74, 152, 8],
          ].map(([sx, sy, sr], idx) => (
            <m.circle
              key={idx}
              cx={sx}
              cy={sy}
              r={sr}
              fill={starFill}
              stroke="#ffffff"
              strokeWidth="1.2"
              animate={active ? { scale: [0.9, 1.18, 0.9] } : undefined}
              transition={{ repeat: Infinity, duration: 2, delay: idx * 0.25 }}
              style={{ transformOrigin: `${sx}px ${sy}px` }}
            />
          ))}
        </g>
      );
    }

    case "canada":
      return (
        <g>
          <rect x="-20" y="-20" width="98" height="300" fill="#d80621" />
          <rect x="78" y="-20" width="104" height="300" fill="#ffffff" />
          <rect x="182" y="-20" width="98" height="300" fill="#d80621" />
          {/* Stylized Canadian Maple Leaf */}
          <m.path
            d="M 130 68 L 139 88 L 156 84 L 148 104 L 166 112 L 146 126 L 150 138 L 133 135 L 133 156 L 127 156 L 127 135 L 110 138 L 114 126 L 94 112 L 112 104 L 104 84 L 121 88 Z"
            fill="#d80621"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.15 }}
            style={{ transformOrigin: "130px 114px" }}
          />
        </g>
      );

    case "brazil":
      return (
        <g>
          <rect x="-40" y="-20" width="340" height="300" fill="#009c3b" />
          <m.polygon
            points="134,52 214,126 134,200 54,126"
            fill="#ffdf00"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 240, damping: 20 }}
            style={{ transformOrigin: "134px 126px" }}
          />
          <circle cx="134" cy="126" r="34" fill="#002776" />
          <path
            d="M 101 120 Q 134 108, 167 130"
            fill="none"
            stroke="#ffffff"
            strokeWidth="6"
          />
        </g>
      );

    case "china":
      return (
        <g>
          <rect x="-40" y="-20" width="340" height="300" fill="#ee1c25" />
          <m.polygon
            points="84,78 90,95 108,95 94,105 99,122 84,112 69,122 74,105 60,95 78,95"
            fill="#ffde00"
            animate={active ? { scale: [0.95, 1.08, 0.95] } : undefined}
            transition={{ repeat: Infinity, duration: 2.4 }}
            style={{ transformOrigin: "84px 102px" }}
          />
          {[
            [118, 72],
            [130, 88],
            [130, 108],
            [118, 124],
          ].map(([sx, sy], idx) => (
            <circle key={idx} cx={sx} cy={sy} r="4.5" fill="#ffde00" />
          ))}
        </g>
      );

    case "france":
      return (
        <g>
          <rect x="-20" y="-20" width="106" height="300" fill="#0055a4" />
          <rect x="86" y="-20" width="88" height="300" fill="#ffffff" />
          <rect x="174" y="-20" width="106" height="300" fill="#ef4135" />
        </g>
      );

    case "italy":
      return (
        <g>
          <rect x="-20" y="-20" width="106" height="300" fill="#009246" />
          <rect x="86" y="-20" width="88" height="300" fill="#ffffff" />
          <rect x="174" y="-20" width="106" height="300" fill="#ce2b37" />
        </g>
      );

    case "mexico":
      return (
        <g>
          <rect x="-20" y="-20" width="104" height="300" fill="#006847" />
          <rect x="84" y="-20" width="92" height="300" fill="#ffffff" />
          <rect x="176" y="-20" width="104" height="300" fill="#ce1126" />
          <circle cx="130" cy="128" r="14" fill="#92400e" />
        </g>
      );

    case "germany":
      return (
        <g>
          <rect x="-40" y="0" width="340" height="90" fill="#1a1a1a" />
          <rect x="-40" y="90" width="340" height="72" fill="#dd0000" />
          <rect x="-40" y="162" width="340" height="108" fill="#ffce00" />
        </g>
      );

    case "spain":
      return (
        <g>
          <rect x="-40" y="20" width="340" height="62" fill="#aa151b" />
          <rect x="-40" y="82" width="340" height="92" fill="#f1bf00" />
          <rect x="-40" y="174" width="340" height="76" fill="#aa151b" />
          <rect x="88" y="108" width="22" height="34" rx="4" fill="#aa151b" />
        </g>
      );

    case "south-korea":
      return (
        <g>
          <rect x="-40" y="-20" width="340" height="300" fill="#ffffff" />
          <m.g
            animate={active ? { rotate: 360 } : undefined}
            transition={{ repeat: Infinity, duration: 16, ease: "linear" }}
            style={{ transformOrigin: "130px 128px" }}
          >
            <path
              d="M 94 128 A 36 36 0 0 1 166 128 Z"
              fill="#cd2e3a"
            />
            <path
              d="M 94 128 A 36 36 0 0 0 166 128 Z"
              fill="#0047a0"
            />
            <circle cx="112" cy="128" r="18" fill="#cd2e3a" />
            <circle cx="148" cy="128" r="18" fill="#0047a0" />
          </m.g>
          {/* Trigrams */}
          <rect x="78" y="72" width="18" height="4" transform="rotate(-38 78 72)" fill="#111" />
          <rect x="166" y="64" width="18" height="4" transform="rotate(38 166 64)" fill="#111" />
          <rect x="82" y="174" width="18" height="4" transform="rotate(38 82 174)" fill="#111" />
          <rect x="162" y="184" width="18" height="4" transform="rotate(-38 162 184)" fill="#111" />
        </g>
      );

    case "singapore":
      return (
        <g>
          <rect x="-40" y="20" width="340" height="110" fill="#ef3340" />
          <rect x="-40" y="130" width="340" height="110" fill="#ffffff" />
          <circle cx="96" cy="102" r="18" fill="#ffffff" />
          <circle cx="103" cy="102" r="15" fill="#ef3340" />
          {[0, 1, 2, 3, 4].map((i) => {
            const a = (i * 72 * Math.PI) / 180;
            return (
              <circle
                key={i}
                cx={110 + Math.cos(a) * 10}
                cy={102 + Math.sin(a) * 10}
                r="2.4"
                fill="#ffffff"
              />
            );
          })}
        </g>
      );

    case "uae":
      return (
        <g>
          <rect x="20" y="20" width="66" height="220" fill="#ff0000" />
          <rect x="86" y="20" width="180" height="82" fill="#00732f" />
          <rect x="86" y="102" width="180" height="52" fill="#ffffff" />
          <rect x="86" y="154" width="180" height="86" fill="#141414" />
        </g>
      );

    case "russia":
      return (
        <g>
          <rect x="-40" y="40" width="340" height="52" fill="#ffffff" />
          <rect x="-40" y="92" width="340" height="42" fill="#0039a6" />
          <rect x="-40" y="134" width="340" height="66" fill="#d52b1e" />
        </g>
      );

    case "argentina":
      return (
        <g>
          <rect x="-40" y="0" width="340" height="92" fill="#74acdf" />
          <rect x="-40" y="92" width="340" height="72" fill="#ffffff" />
          <rect x="-40" y="164" width="340" height="96" fill="#74acdf" />
          <m.circle
            cx="130"
            cy="128"
            r="17"
            fill="#f6b40e"
            animate={active ? { scale: [0.92, 1.12, 0.92] } : undefined}
            transition={{ repeat: Infinity, duration: 2.2 }}
            style={{ transformOrigin: "130px 128px" }}
          />
        </g>
      );

    case "egypt":
      return (
        <g>
          <rect x="-40" y="20" width="340" height="78" fill="#ce1126" />
          <rect x="-40" y="98" width="340" height="56" fill="#ffffff" />
          <rect x="-40" y="154" width="340" height="86" fill="#141414" />
          <polygon points="130,108 142,142 118,142" fill="#c09300" />
        </g>
      );

    case "south-africa":
      return (
        <g>
          <rect x="-40" y="30" width="340" height="95" fill="#e03c31" />
          <rect x="-40" y="125" width="340" height="105" fill="#001489" />
          <path
            d="M 20 55 L 122 128 L 260 128 M 20 200 L 122 128"
            fill="none"
            stroke="#ffffff"
            strokeWidth="36"
          />
          <path
            d="M 20 55 L 122 128 L 260 128 M 20 200 L 122 128"
            fill="none"
            stroke="#007749"
            strokeWidth="22"
          />
          <polygon points="20,72 98,128 20,184" fill="#141414" stroke="#ffb81c" strokeWidth="7" />
        </g>
      );

    case "pakistan":
      return (
        <g>
          <rect x="-20" y="0" width="88" height="260" fill="#ffffff" />
          <rect x="68" y="0" width="212" height="260" fill="#01411c" />
          <circle cx="144" cy="122" r="26" fill="#ffffff" />
          <circle cx="152" cy="114" r="22" fill="#01411c" />
          <circle cx="162" cy="102" r="6" fill="#ffffff" />
        </g>
      );

    case "thailand":
      return (
        <g>
          <rect x="-40" y="20" width="340" height="42" fill="#a51931" />
          <rect x="-40" y="62" width="340" height="32" fill="#f4f5f8" />
          <rect x="-40" y="94" width="340" height="68" fill="#2d2a4a" />
          <rect x="-40" y="162" width="340" height="32" fill="#f4f5f8" />
          <rect x="-40" y="194" width="340" height="52" fill="#a51931" />
        </g>
      );

    case "turkey":
      return (
        <g>
          <rect x="-40" y="0" width="340" height="260" fill="#e30a17" />
          <circle cx="116" cy="120" r="26" fill="#ffffff" />
          <circle cx="124" cy="120" r="21" fill="#e30a17" />
          <polygon
            points="154,108 158,118 168,118 160,124 163,134 154,128 145,134 148,124 140,118 150,118"
            fill="#ffffff"
          />
        </g>
      );

    case "sri-lanka":
    default:
      return (
        <g>
          {/* Golden Lion Flag ground */}
          <rect x="-40" y="-20" width="340" height="300" fill="#ffb700" />
          {/* Green & Orange vertical stripes (hoist) */}
          <rect x="44" y="28" width="30" height="204" fill="#005f56" />
          <rect x="78" y="28" width="30" height="204" fill="#eb7400" />
          {/* Maroon field with golden border */}
          <rect
            x="112"
            y="28"
            width="140"
            height="204"
            fill="#8d153a"
            stroke="#ffb700"
            strokeWidth="6"
          />
          {/* Four Bo leaves in the maroon corners */}
          {[
            [130, 48],
            [234, 48],
            [130, 212],
            [234, 212],
          ].map(([lx, ly], idx) => (
            <m.path
              key={idx}
              d={`M ${lx} ${ly - 9} Q ${lx + 10} ${ly} ${lx} ${ly + 9} Q ${lx - 10} ${ly} ${lx} ${ly - 9} Z`}
              fill="#ffb700"
              animate={active ? { opacity: [0.7, 1, 0.7] } : undefined}
              transition={{ repeat: Infinity, duration: 2.6, delay: idx * 0.3 }}
            />
          ))}
          {/* Stylized golden lion with raised sword */}
          <m.g
            animate={active ? { y: [0, -1.6, 0] } : undefined}
            transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
            style={{ transformOrigin: "182px 140px" }}
          >
            <path
              d="M 150 158 Q 146 132 160 118 L 176 108 Q 190 104 198 114 L 212 106 L 216 114 L 202 126 Q 210 142 204 164 L 214 180 L 200 180 L 194 164 L 172 168 L 160 184 L 146 184 Z"
              fill="#ffb700"
            />
            <circle cx="186" cy="114" r="15" fill="#ffb700" />
            <circle cx="182" cy="112" r="2.2" fill="#8d153a" />
            <path
              d="M 218 82 L 222 120"
              stroke="#ffb700"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <path
              d="M 210 88 L 230 80"
              stroke="#ffb700"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </m.g>
        </g>
      );
  }
}

/* ========================================================================== */
/* Sri Lankan Province Flag Artwork (Stylized Palettes + Emblems)             */
/* ========================================================================== */

function ProvinceFlagEmblemArtwork({
  emblem,
  accent,
  active,
}: {
  emblem: SLProvinceFlagEmblem;
  accent: string;
  active: boolean;
}) {
  switch (emblem) {
    case "sun":
      return (
        <m.g
          animate={active ? { rotate: 360 } : undefined}
          transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
          style={{ transformOrigin: "156px 128px" }}
        >
          <circle cx="156" cy="128" r="22" fill={accent} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={156 + Math.cos(a) * 30}
                y1={128 + Math.sin(a) * 30}
                x2={156 + Math.cos(a) * 42}
                y2={128 + Math.sin(a) * 42}
                stroke={accent}
                strokeWidth="5"
                strokeLinecap="round"
              />
            );
          })}
        </m.g>
      );
    case "wave":
      return (
        <g fill="none" stroke={accent} strokeWidth="7" strokeLinecap="round">
          {[104, 128, 152].map((y, i) => (
            <m.path
              key={y}
              d={`M 112 ${y} Q 134 ${y - 14} 156 ${y} T 200 ${y}`}
              animate={active ? { x: [0, 7, 0] } : undefined}
              transition={{
                repeat: Infinity,
                duration: 2.4,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          ))}
        </g>
      );
    case "lion":
      return (
        <g fill={accent}>
          <path d="M 118 160 Q 114 122 136 108 L 160 98 Q 180 94 190 108 L 186 164 L 170 164 L 168 146 L 142 148 L 136 164 Z" />
          <circle cx="166" cy="106" r="16" />
          <circle cx="160" cy="104" r="2.4" fill={accent === "#ffd166" ? "#7a1f12" : "#fff"} />
          <path
            d="M 192 76 L 196 116 M 184 84 L 202 74"
            stroke={accent}
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        </g>
      );
    case "lamp":
      return (
        <g>
          <path
            d="M 112 140 Q 156 164 200 140 L 186 166 Q 156 184 126 166 Z"
            fill={accent}
          />
          <rect x="146" y="170" width="20" height="14" fill={accent} />
          <m.ellipse
            cx="156"
            cy="116"
            rx="12"
            ry="24"
            fill="#fff7d6"
            animate={active ? { scale: [0.92, 1.08, 0.92], opacity: [0.8, 1, 0.8] } : undefined}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            style={{ transformOrigin: "156px 128px" }}
          />
          <ellipse cx="156" cy="124" rx="5.5" ry="12" fill={accent} />
        </g>
      );
    case "conch":
      return (
        <g fill="none" stroke={accent} strokeLinecap="round">
          <path
            d="M 124 152 Q 118 112 150 104 Q 182 98 190 126 Q 196 148 170 156 Q 148 162 140 144 Q 134 128 152 122 Q 168 118 172 132"
            strokeWidth="9"
          />
          <path d="M 124 152 L 114 172 L 142 164" strokeWidth="7" />
        </g>
      );
    case "leaf":
      return (
        <g fill={accent}>
          <path d="M 156 84 Q 200 108 186 156 Q 162 182 126 164 Q 118 120 156 84 Z" />
          <path
            d="M 156 90 L 158 160 M 157 118 L 140 108 M 157 136 L 176 126"
            stroke={active ? "#14532d" : "#0b3b20"}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      );
    case "stupa":
      return (
        <g fill={accent}>
          <path d="M 112 172 L 200 172 L 192 156 L 120 156 Z" />
          <path d="M 126 156 Q 156 90 186 156 Z" />
          <rect x="150" y="82" width="12" height="26" />
          <rect x="144" y="72" width="24" height="12" rx="4" />
          <path d="M 156 56 L 162 74 L 150 74 Z" />
        </g>
      );
    case "arch":
      return (
        <g fill="none" stroke={accent} strokeWidth="11" strokeLinejoin="round">
          <path d="M 118 176 L 118 126 Q 118 88 156 88 Q 194 88 194 126 L 194 176" />
          <path d="M 100 176 L 212 176" strokeWidth="8" />
          <path d="M 156 88 L 156 58" strokeWidth="6" />
        </g>
      );
    case "gem":
    default:
      return (
        <m.g
          animate={active ? { rotate: [0, 5, -5, 0] } : undefined}
          transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
          style={{ transformOrigin: "156px 130px" }}
        >
          <polygon
            points="156,82 200,120 156,176 112,120"
            fill={accent}
            stroke="#fff"
            strokeWidth="4"
          />
          <path
            d="M 112 120 L 200 120 M 156 82 L 136 120 L 156 176 L 176 120 Z"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="3"
          />
        </m.g>
      );
  }
}

function ProvinceFlagArtwork({
  code,
  style,
  imageSrc,
  active,
}: {
  code: string;
  style: SLProvinceFlagStyle;
  imageSrc?: string;
  active: boolean;
}) {
  if (imageSrc) {
    return (
      <image
        href={imageSrc}
        x="-20"
        y="-10"
        width="300"
        height="280"
        preserveAspectRatio="xMidYMid slice"
      />
    );
  }

  return (
    <g aria-label={`${code} province flag`}>
      <rect x="-40" y="-20" width="340" height="300" fill={style.field} />
      {/* Vertical hoist band */}
      <rect x="-40" y="-20" width="118" height="300" fill={style.hoist} />
      {/* Inner accent border */}
      <rect
        x="88"
        y="22"
        width="176"
        height="216"
        fill={style.field}
        stroke={style.accent}
        strokeWidth="5"
      />
      {/* Subtle diagonal silk sheen */}
      <m.rect
        x="86"
        y="22"
        width="18"
        height="216"
        fill="rgba(255,255,255,0.22)"
        animate={active ? { x: [86, 244] } : undefined}
        transition={{
          repeat: Infinity,
          duration: 3.4,
          ease: "easeInOut",
          repeatDelay: 1.2,
        }}
      />
      {/* Hoist ornament stripe */}
      <rect
        x="14"
        y="34"
        width="16"
        height="192"
        fill={style.accent}
        opacity="0.9"
      />
      <ProvinceFlagEmblemArtwork
        emblem={style.emblem}
        accent={style.accent}
        active={active}
      />
    </g>
  );
}

export type GeoFillSurface = {
  mode: "pastel" | "country-flag" | "sl-national-flag" | "province-flag";
  canvasBg: string;
  strokeColor: string;
  titleColor: string;
  badgeLabel: string;
};

/**
 * Resolves the surface palette for any geo contour given the LK fill mode.
 * Countries always render their national flag; LK provinces/districts switch
 * between pastel bands, the Sri Lankan national flag, and province flags.
 */
const GEO_STAGE_CANVAS_BG = "#fef3ee";

export function getGeoContourSurface(
  entry: GeoContourEntry,
  lkFillMode: LkFillMode = "pastel",
): GeoFillSurface {
  if (entry.kind === "country" && entry.flagTheme) {
    return {
      mode: "country-flag",
      canvasBg: GEO_STAGE_CANVAS_BG,
      strokeColor: entry.flagTheme.strokeColor,
      titleColor: entry.flagTheme.titleColor,
      badgeLabel: entry.flagTheme.paletteLabel,
    };
  }

  if (lkFillMode === "national-flag") {
    return {
      mode: "sl-national-flag",
      canvasBg: GEO_STAGE_CANVAS_BG,
      strokeColor: "#5c0d24",
      titleColor: "#5c0d24",
      badgeLabel: "Sri Lankan National Flag · Golden Lion, Maroon, Saffron & Green",
    };
  }

  const provinceStyle = entry.provinceCode
    ? SL_PROVINCE_FLAG_STYLES[entry.provinceCode]
    : undefined;

  if (lkFillMode === "province-flag" && provinceStyle) {
    return {
      mode: "province-flag",
      canvasBg: GEO_STAGE_CANVAS_BG,
      strokeColor: provinceStyle.stroke,
      titleColor: provinceStyle.stroke,
      badgeLabel: `${provinceStyle.name} Province Flag Palette`,
    };
  }

  return {
    mode: "pastel",
    canvasBg: GEO_STAGE_CANVAS_BG,
    strokeColor: "#555b66",
    titleColor: "#5a606b",
    badgeLabel: "Offset 3-Band Pastel Print Plates",
  };
}

/* ========================================================================== */
/* Contour Stage: LK Offset 3-Band Pastel vs Country Full Flag Theme          */
/* ========================================================================== */

function OffsetBandContourStage({
  entry,
  active,
  replayKey = 0,
  lkFillMode = "pastel",
  provinceFlagImages,
}: {
  entry: GeoContourEntry;
  active: boolean;
  replayKey?: number;
  lkFillMode?: LkFillMode;
  provinceFlagImages?: Partial<Record<string, string>>;
}) {
  const maskId = useId().replace(/:/g, "");
  const surface = getGeoContourSurface(entry, lkFillMode);
  const isCountry = entry.kind === "country" && Boolean(entry.flagTheme);
  const isFlagFill = surface.mode !== "pastel";
  const strokeColor = surface.strokeColor;
  const titleColor = surface.titleColor;

  const provinceStyle = entry.provinceCode
    ? SL_PROVINCE_FLAG_STYLES[entry.provinceCode]
    : undefined;
  const provinceImageSrc = entry.provinceCode
    ? provinceFlagImages?.[entry.provinceCode]
    : undefined;

  const [topBand, midBand, botBand] = entry.bands ?? [
    "#fbd0b4",
    "#f7a896",
    "#e29396",
  ];

  return (
    <m.div
      key={`${entry.id}-${replayKey}`}
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, y: -10 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-1 flex-col items-center justify-center py-4"
    >
      <svg
        viewBox="0 0 260 260"
        className="h-72 w-72 overflow-visible sm:h-80 sm:w-80"
        aria-label={`${entry.label} contour map`}
      >
        <defs>
          {/* Soft-rounded offset silhouette mask */}
          <mask id={`prov-mask-${maskId}`}>
            <rect x="-40" y="-40" width="340" height="340" fill="black" />
            <g transform={isCountry ? "translate(-6, -3)" : "translate(-9, -4)"}>
              {entry.paths.map((d, idx) => (
                <path
                  key={idx}
                  d={d}
                  fill="white"
                  stroke="white"
                  strokeWidth={isCountry ? "5" : "8"}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              ))}
            </g>
          </mask>
        </defs>

        {isFlagFill ? (
          /* Flag Mode: Geographic Silhouette Filled With Animated Flag Artwork */
          <m.g
            mask={`url(#prov-mask-${maskId})`}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={
              active
                ? {
                    opacity: 1,
                    scale: 1,
                    x: [0, -2, 0],
                    y: [0, -1.5, 0],
                  }
                : { opacity: 1, scale: 1 }
            }
            transition={{
              opacity: { duration: 0.4 },
              scale: { type: "spring", stiffness: 240, damping: 22 },
              x: { repeat: Infinity, duration: 4.4, ease: "easeInOut" },
              y: { repeat: Infinity, duration: 4.4, ease: "easeInOut" },
            }}
          >
            {surface.mode === "country-flag" && entry.flagTheme ? (
              <CountryFlagArtwork
                flagId={entry.flagTheme.flagId}
                active={active}
              />
            ) : surface.mode === "sl-national-flag" ? (
              <CountryFlagArtwork flagId="sri-lanka" active={active} />
            ) : provinceStyle && entry.provinceCode ? (
              <ProvinceFlagArtwork
                code={entry.provinceCode}
                style={provinceStyle}
                imageSrc={provinceImageSrc}
                active={active}
              />
            ) : (
              <CountryFlagArtwork flagId="sri-lanka" active={active} />
            )}
            {/* Subtle Silk Flag Wave Highlight Sweep */}
            <m.rect
              x="-120"
              y="-30"
              width="75"
              height="320"
              fill="rgba(255,255,255,0.2)"
              transform="rotate(18)"
              animate={active ? { x: [-120, 380] } : undefined}
              transition={{
                repeat: Infinity,
                duration: 3.6,
                ease: "easeInOut",
                repeatDelay: 1.1,
              }}
            />
          </m.g>
        ) : (
          /* Sri Lanka Province / District Mode: Staggered Offset 3-Band Pastel Print Plates */
          <m.g
            mask={`url(#prov-mask-${maskId})`}
            animate={
              active
                ? {
                    x: [0, -2.5, 0],
                    y: [0, -1.8, 0],
                  }
                : undefined
            }
            transition={{ repeat: Infinity, duration: 4.6, ease: "easeInOut" }}
          >
            <m.polygon
              points="-30,-20 290,-20 290,104 -30,68"
              fill={topBand}
              initial={{ opacity: 0, x: -24, y: -8 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 22,
                delay: 0.08,
              }}
            />

            <m.polygon
              points="-30,76 290,112 290,142 -30,168"
              fill={midBand}
              initial={{ opacity: 0, x: 26 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 22,
                delay: 0.2,
              }}
            />

            <m.polygon
              points="-30,176 290,150 290,285 -30,285"
              fill={botBand}
              initial={{ opacity: 0, x: -22, y: 10 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 240,
                damping: 22,
                delay: 0.32,
              }}
            />
          </m.g>
        )}

        {/* Crisp Fine Line-Art Geographic Boundary Self-Drawing Over Fill */}
        {entry.paths.map((d, idx) => (
          <m.path
            key={`stroke-${entry.id}-${idx}`}
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={isCountry ? "2.1" : "1.75"}
            strokeLinejoin="round"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.35 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 1.05,
              delay: idx * 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          />
        ))}
      </svg>

      {/* Clean Editorial Label Underneath */}
      <m.p
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.22 }}
        style={{ color: titleColor }}
        className="mt-3 text-center text-3xl font-medium tracking-tight sm:text-4xl"
      >
        {entry.label}
      </m.p>
    </m.div>
  );
}

const LK_FILL_MODE_OPTIONS: readonly {
  value: LkFillMode;
  label: string;
  title: string;
}[] = [
  { value: "pastel", label: "Pastel Bands", title: "Offset 3-band pastel print plates" },
  { value: "national-flag", label: "Sri Lanka Flag", title: "Fill LK shapes with the Sri Lankan national flag" },
  { value: "province-flag", label: "Province Flag", title: "Fill each LK shape with its own province flag" },
];

export function ProvinceContourExplorer({
  query: controlledQuery,
  onQueryChange,
  playing = true,
  replayKey = 0,
  lkFillMode: controlledLkFillMode,
  onLkFillModeChange,
  provinceFlagImages,
}: {
  query?: string;
  onQueryChange?: (next: string) => void;
  playing?: boolean;
  replayKey?: number;
  /** How Sri Lankan provinces & districts are filled. Countries always use their national flag. */
  lkFillMode?: LkFillMode;
  onLkFillModeChange?: (next: LkFillMode) => void;
  /** Optional real flag artwork URLs keyed by province code (WP, CP, SP, NP, EP, NW, NC, UP, SG). */
  provinceFlagImages?: Partial<Record<string, string>>;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const active = useStageActive(stageRef, playing);

  const [uncontrolledQuery, setUncontrolledQuery] = useState("");
  const query = controlledQuery ?? uncontrolledQuery;
  const updateQuery = (next: string) => {
    setUncontrolledQuery(next);
    onQueryChange?.(next);
  };

  const [uncontrolledLkFillMode, setUncontrolledLkFillMode] =
    useState<LkFillMode>("pastel");
  const lkFillMode = controlledLkFillMode ?? uncontrolledLkFillMode;
  const updateLkFillMode = (next: LkFillMode) => {
    setUncontrolledLkFillMode(next);
    onLkFillModeChange?.(next);
  };

  const [autoIdx, setAutoIdx] = useState(0);

  useEffect(() => {
    if (!active || query.trim().length > 0) return;
    const id = window.setInterval(() => {
      setAutoIdx((i) => (i + 1) % SHOWCASE_ROTATION_IDS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [active, query]);

  const matchedContour = useMemo(() => findGeoContour(query), [query]);

  const fallbackEntry = useMemo(() => {
    const targetId =
      SHOWCASE_ROTATION_IDS[autoIdx % SHOWCASE_ROTATION_IDS.length];
    return (
      ALL_GEO_CONTOURS.find((e) => e.id === targetId) ?? ALL_GEO_CONTOURS[0]
    );
  }, [autoIdx]);

  const activeEntry = matchedContour ?? fallbackEntry;
  const surface = getGeoContourSurface(activeEntry, lkFillMode);
  const stageBg = surface.canvasBg;
  const isLkTerritory = activeEntry.kind !== "country";
  const activeProvinceStyle = activeEntry.provinceCode
    ? SL_PROVINCE_FLAG_STYLES[activeEntry.provinceCode]
    : undefined;

  return (
    <div
      ref={stageRef}
      style={{ backgroundColor: stageBg }}
      className="relative flex min-h-[480px] w-full flex-col justify-between gap-4 p-5 transition-colors duration-500 sm:p-8"
    >
      <div className="mx-auto flex w-full max-w-xl flex-col gap-2.5">
        {/* Clean Search Bar */}
        <div className="relative w-full">
          <Search
            aria-hidden
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5a606b]/70"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => updateQuery(e.target.value)}
            placeholder="Type a province, district, or country (e.g. Kandy, Colombo, USA, Europe, Japan)..."
            aria-label="Type a province, district, or country to animate"
            className="w-full border-2 border-ink bg-white py-2.5 pl-10 pr-10 text-sm font-bold text-ink shadow-[4px_4px_0_0_#0a0a0a] placeholder:font-medium placeholder:text-ink/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          />
          {query && (
            <button
              type="button"
              onClick={() => updateQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center border border-ink bg-paper text-ink hover:bg-saffron"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Sri Lanka Fill Mode Switcher */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="font-mono text-[10px] font-black uppercase tracking-wider text-ink/60">
            LK Fill:
          </span>
          <div className="inline-flex flex-wrap border-2 border-ink bg-white shadow-[2px_2px_0_0_#0a0a0a]">
            {LK_FILL_MODE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                title={opt.title}
                aria-pressed={lkFillMode === opt.value}
                onClick={() => updateLkFillMode(opt.value)}
                className={`px-2.5 py-1 font-mono text-[10px] font-black uppercase transition ${
                  lkFillMode === opt.value
                    ? "bg-ink text-white"
                    : "bg-white text-ink/75 hover:bg-saffron hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          {isLkTerritory && activeProvinceStyle && (
            <span className="font-mono text-[10px] font-bold uppercase text-ink/55">
              · {activeProvinceStyle.name} Province
            </span>
          )}
        </div>
      </div>

      {/* Full-Stage Centered Contour Map Animation */}
      <AnimatePresence mode="wait">
        <OffsetBandContourStage
          key={`${activeEntry.id}-${lkFillMode === "pastel" || !isLkTerritory ? "base" : lkFillMode}-${replayKey}`}
          entry={activeEntry}
          active={active}
          replayKey={replayKey}
          lkFillMode={lkFillMode}
          provinceFlagImages={provinceFlagImages}
        />
      </AnimatePresence>
    </div>
  );
}

/** Backwards-compatible alias */
export const PlanetEarthGeoExplorer = ProvinceContourExplorer;
