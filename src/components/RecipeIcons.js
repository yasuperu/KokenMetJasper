/*
  Handgetekende gerecht-iconen voor recepten zonder foto, in dezelfde stijl
  als de etenstekeningen in Doodles.js (dikke inktlijn, gedempte kleuren).
  Allemaal in een 96×96 viewBox. Kies per recept met het veld "icon".
*/

const INK = "var(--ink)";
const L = { stroke: INK, strokeWidth: 2.6, strokeLinecap: "round", strokeLinejoin: "round" };
const thin = { ...L, strokeWidth: 1.8 };

const Svg = ({ children, ...props }) => (
  <svg viewBox="0 0 96 96" aria-hidden="true" {...props}>
    {children}
  </svg>
);

// Kom van opzij; inhoud wordt boven de rand (y≈50) getekend
const Bowl = ({ color = "var(--cobalt)" }) => (
  <>
    <path d="M12 50h72c0 17-15 30-36 30S12 67 12 50z" fill={color} {...L} />
    <path d="M38 80h20l-2 6H40z" fill={color} {...L} />
    <path d="M20 58c4 8 12 13 22 14" fill="none" stroke="var(--cream-light)" strokeWidth="2.6" strokeLinecap="round" opacity=".6" />
  </>
);

const Leaflet = ({ x, y, r = 0, s = 1, color = "var(--leaf)" }) => (
  <path
    d="M0 0c6-6 15-6 18 0-3 6-12 6-18 0z"
    transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
    fill={color}
    {...thin}
  />
);

const Cube = ({ x, y, s = 9, color = "var(--cream-light)", r = 0 }) => (
  <rect x={x} y={y} width={s} height={s} rx="1.8" transform={`rotate(${r} ${x + s / 2} ${y + s / 2})`} fill={color} {...thin} />
);

/* ---------- Bowls ---------- */

export function BuddhaBowl(props) {
  return (
    <Svg {...props}>
      <Leaflet x={18} y={44} r={-20} s={1.2} />
      <Leaflet x={60} y={36} r={15} s={1.1} />
      <Cube x={26} y={38} color="var(--carrot)" r={-12} />
      <Cube x={36} y={42} color="var(--carrot)" r={10} />
      <Cube x={30} y={30} color="var(--carrot)" r={25} />
      <path d="M52 46c2-10 10-16 20-14-8 2-13 7-14 14z" fill="var(--leaf-light)" {...thin} />
      <path d="M46 44c3-9 10-13 18-12-7 3-11 7-12 13z" fill="var(--leaf-light)" {...thin} />
      <circle cx="44" cy="34" r="3.6" fill="var(--mustard)" {...thin} />
      <circle cx="50" cy="38" r="3.6" fill="var(--mustard)" {...thin} />
      <circle cx="47" cy="29" r="3.6" fill="var(--mustard)" {...thin} />
      <Bowl color="var(--cobalt)" />
    </Svg>
  );
}

export function PokeBowl(props) {
  return (
    <Svg {...props}>
      <ellipse cx="48" cy="44" rx="30" ry="9" fill="var(--cream-light)" {...thin} />
      <Cube x={30} y={34} color="var(--carrot)" r={10} />
      <Cube x={40} y={30} color="var(--carrot)" r={-14} />
      <Cube x={34} y={26} color="var(--carrot)" r={20} />
      <path d="M52 42c2-9 9-14 18-12-7 2-11 6-12 12z" fill="var(--leaf-light)" {...thin} />
      <path d="M56 26l12 10M60 24l10 9" fill="none" stroke="var(--carrot)" strokeWidth="2.6" strokeLinecap="round" />
      <Bowl color="var(--ink)" />
    </Svg>
  );
}

export function SaagPaneer(props) {
  return (
    <Svg {...props}>
      <path d="M16 50c4-10 17-15 32-15s28 5 32 15z" fill="var(--leaf)" {...L} />
      <Cube x={30} y={38} s={10} r={-10} />
      <Cube x={46} y={36} s={10} r={12} />
      <Cube x={58} y={42} s={9} r={-6} />
      <Leaflet x={40} y={28} r={-30} s={0.9} color="var(--leaf-light)" />
      <Bowl color="var(--rose)" />
    </Svg>
  );
}

export function Bami(props) {
  return (
    <Svg {...props}>
      <path d="M64 6L44 44M75 10L52 46" fill="none" stroke="var(--carrot)" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M17 50c3-15 17-22 31-22s28 7 31 22z" fill="#f1d9a6" {...L} />
      <path
        d="M24 46c3-6 7-6 9-2s6 4 8-1 6-6 9-1 6 4 8-1 6-5 9 0M27 40c3-5 7-5 9-1s6 3 8-2 6-5 9 0 6 3 8-1M34 34c3-4 6-4 8-1s5 2 7-1 5-3 7 0"
        fill="none"
        stroke="#b8925a"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <Cube x={30} y={36} s={8} color="#e9c27a" r={-12} />
      <Cube x={55} y={38} s={8} color="#e9c27a" r={14} />
      <circle cx="44" cy="40" r="2.6" fill="var(--leaf-light)" {...thin} />
      <circle cx="64" cy="44" r="2.6" fill="var(--leaf-light)" {...thin} />
      <Bowl color="var(--tomato)" />
    </Svg>
  );
}

export function Tempeh(props) {
  return (
    <Svg {...props}>
      <path d="M24 48l10-14 6 4-9 12zM36 48l8-15 6 3-7 13zM48 48l10-14 6 4-9 12z" fill="#8a5a33" {...thin} />
      <path d="M58 30c3-10 10-16 18-14-1 8-7 13-16 16z" fill="var(--tomato)" {...thin} />
      <path d="M74 16c2-3 5-4 8-3" fill="none" {...thin} />
      <Bowl color="var(--plum)" />
    </Svg>
  );
}

export function AardappelkroketSalade(props) {
  return (
    <Svg {...props}>
      <Leaflet x={14} y={46} r={-25} s={1.3} color="var(--leaf-light)" />
      <Leaflet x={60} y={42} r={-10} s={1.3} color="var(--leaf-light)" />
      <rect x="24" y="32" width="16" height="9" rx="4.5" transform="rotate(-18 32 36)" fill="var(--mustard)" {...thin} />
      <rect x="40" y="38" width="16" height="9" rx="4.5" transform="rotate(12 48 42)" fill="var(--mustard)" {...thin} />
      <rect x="34" y="26" width="16" height="9" rx="4.5" transform="rotate(8 42 30)" fill="var(--mustard)" {...thin} />
      <rect x="56" y="30" width="11" height="11" rx="2" fill="var(--cream-light)" {...thin} />
      <path d="M58 34l7-2M58 38l7-2" fill="none" stroke="#8a5a33" strokeWidth="1.6" strokeLinecap="round" />
      <Bowl color="var(--leaf)" />
    </Svg>
  );
}

/* ---------- Borden en schalen ---------- */

export function PadKrapow(props) {
  return (
    <Svg {...props}>
      <ellipse cx="48" cy="62" rx="40" ry="16" fill="var(--cream-light)" {...L} />
      <ellipse cx="48" cy="62" rx="30" ry="10" fill="none" {...thin} opacity=".4" />
      <path d="M18 60c0-14 12-24 24-24s20 10 20 22c-14 6-30 6-44 2z" fill="#fff" {...L} />
      <path d="M40 60c2-8 10-12 18-10s14 6 16 12c-10 4-24 4-34-2z" fill="#8a5a33" {...L} />
      <Leaflet x={50} y={50} r={-30} s={0.9} />
      <Leaflet x={62} y={52} r={20} s={0.8} />
      <path d="M72 44c3-6 8-9 13-8-1 5-6 8-12 9z" fill="var(--tomato)" {...thin} />
    </Svg>
  );
}

export function WatermeloenSalade(props) {
  return (
    <Svg {...props}>
      <path d="M10 40h76c0 20-17 36-38 36S10 60 10 40z" fill="var(--leaf)" {...L} />
      <path d="M16 40h64c0 16-14 30-32 30S16 56 16 40z" fill="var(--tomato)" stroke="none" />
      <path d="M10 40h76" fill="none" {...L} />
      <path d="M30 50l-1 3M44 56l-1 3M58 50l-1 3M50 46l-1 3M38 47l-1 3" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      <Cube x={58} y={22} s={11} r={10} />
      <Cube x={70} y={28} s={9} r={-12} />
      <Leaflet x={22} y={28} r={-20} s={1.2} />
      <Leaflet x={34} y={24} r={10} s={1} color="var(--leaf-light)" />
    </Svg>
  );
}

export function BakedOats(props) {
  return (
    <Svg {...props}>
      <ellipse cx="48" cy="44" rx="36" ry="12" fill="var(--mustard)" {...L} />
      <path d="M12 44v14c0 8 16 14 36 14s36-6 36-14V44" fill="var(--carrot)" {...L} />
      <ellipse cx="48" cy="44" rx="36" ry="12" fill="#e9c27a" {...L} />
      {[
        [32, 42],
        [46, 39],
        [60, 43],
        [40, 48],
        [55, 49],
      ].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <ellipse cx={x} cy={y} rx="6" ry="3.6" fill="var(--cream-light)" {...thin} />
          <circle cx={x} cy={y} r="1" fill={INK} />
        </g>
      ))}
    </Svg>
  );
}

export function GnocchiTraybake(props) {
  return (
    <Svg {...props}>
      <path d="M8 36l10-10h60l10 10v30l-10 8H18L8 66z" fill="#c9cdd3" {...L} />
      <path d="M16 38h64v24H16z" fill="var(--cream-dark)" {...thin} />
      {[
        [24, 44],
        [36, 50],
        [48, 44],
        [60, 52],
        [30, 56],
        [68, 44],
      ].map(([x, y]) => (
        <g key={`${x}${y}`}>
          <ellipse cx={x} cy={y} rx="5.5" ry="4" fill="#f1d9a6" {...thin} />
          <path d={`M${x - 2} ${y - 2}v4M${x + 1} ${y - 2}v4`} stroke="#b8925a" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      ))}
      <circle cx="42" cy="56" r="4.5" fill="var(--tomato)" {...thin} />
      <circle cx="56" cy="42" r="4.5" fill="var(--tomato)" {...thin} />
      <circle cx="72" cy="56" r="4.5" fill="var(--tomato)" {...thin} />
      <path d="M26 50l6-2M64 48l6 2" fill="none" stroke="var(--carrot)" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  );
}

export function Flatbread(props) {
  return (
    <Svg {...props}>
      <path d="M10 62c4-24 26-38 50-36 16 2 26 14 26 26 0 8-6 14-16 16-20 4-44 2-60-6z" fill="#e8cf9c" {...L} />
      <path d="M22 58c6-12 20-20 34-18" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round" />
      <path d="M22 58c6-12 20-20 34-18" fill="none" {...thin} opacity=".35" />
      <Cube x={34} y={46} s={8} color="var(--plum)" r={12} />
      <Cube x={46} y={42} s={8} color="var(--plum)" r={-10} />
      <Cube x={58} y={48} s={8} color="var(--plum)" r={20} />
      <Cube x={44} y={54} s={7} color="var(--plum)" r={-4} />
      <circle cx="30" cy="38" r="1.6" fill="#b8925a" />
      <circle cx="66" cy="34" r="1.6" fill="#b8925a" />
      <Leaflet x={64} y={40} r={-20} s={0.8} />
    </Svg>
  );
}

export function Taco(props) {
  return (
    <Svg {...props}>
      {/* achterkant van de schelp */}
      <path d="M8 70C8 42 26 24 48 24s40 18 40 46z" fill="#d9a72f" {...L} />
      {/* vulling tussen de twee helften */}
      <path d="M15 66C16 46 30 32 48 32s32 14 33 34" fill="none" stroke="var(--leaf-light)" strokeWidth="9" strokeLinecap="round" />
      <path d="M15 66C16 46 30 32 48 32s32 14 33 34" fill="none" stroke={INK} strokeWidth="1.8" strokeDasharray="3 6" strokeLinecap="round" />
      <circle cx="24" cy="46" r="3.4" fill="var(--tomato)" {...thin} />
      <circle cx="44" cy="33" r="3.4" fill="var(--tomato)" {...thin} />
      <circle cx="66" cy="38" r="3.4" fill="var(--tomato)" {...thin} />
      <circle cx="34" cy="37" r="2.6" fill="var(--mustard)" {...thin} />
      <circle cx="56" cy="33" r="2.6" fill="var(--mustard)" {...thin} />
      <circle cx="76" cy="52" r="2.6" fill="var(--mustard)" {...thin} />
      {/* voorkant van de schelp */}
      <path d="M20 70c0-20 12-32 28-32s28 12 28 32z" fill="var(--mustard)" {...L} />
      <path d="M28 62c2-10 8-16 16-17" fill="none" stroke="var(--cream-light)" strokeWidth="2.6" strokeLinecap="round" opacity=".7" />
      <circle cx="54" cy="56" r="1.4" fill="#b8925a" />
      <circle cx="62" cy="62" r="1.4" fill="#b8925a" />
      <circle cx="46" cy="64" r="1.4" fill="#b8925a" />
      <path d="M6 70h84" fill="none" {...L} />
    </Svg>
  );
}

/* ---------- Pannen ---------- */

export function Stoofpot(props) {
  return (
    <Svg {...props}>
      <path d="M38 18c-2-5 2-8 0-12M50 18c-2-5 2-8 0-12" fill="none" {...thin} opacity=".6" />
      <path d="M16 36h64v26c0 10-8 16-18 16H34c-10 0-18-6-18-16z" fill="var(--tomato)" {...L} />
      <path d="M8 40h8M80 40h8" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="48" cy="36" rx="32" ry="7" fill="#6b3f22" {...L} />
      <path d="M30 36c2-3 6-3 8 0M44 34c2-3 6-3 8 0M58 36c2-3 6-3 8 0" fill="none" stroke="var(--carrot)" strokeWidth="3" strokeLinecap="round" />
      <Leaflet x={52} y={30} r={-15} s={1} color="var(--leaf)" />
    </Svg>
  );
}

export function Tajine(props) {
  return (
    <Svg {...props}>
      <path d="M48 10c-2 0-3 2-3 4l-1 6c-10 8-20 22-24 34h56c-4-12-14-26-24-34l-1-6c0-2-1-4-3-4z" fill="var(--carrot)" {...L} />
      <circle cx="48" cy="10" r="4" fill="var(--mustard)" {...L} />
      <path d="M30 42c10 3 26 3 36 0" fill="none" stroke="var(--mustard)" strokeWidth="3" strokeLinecap="round" />
      <path d="M8 58c0-4 4-6 8-6h64c4 0 8 2 8 6 0 8-18 14-40 14S8 66 8 58z" fill="var(--cobalt)" {...L} />
      <path d="M20 60h56" fill="none" stroke="var(--mustard)" strokeWidth="2.6" strokeDasharray="2 5" strokeLinecap="round" />
    </Svg>
  );
}

/* ---------- Soep ---------- */

export function Soep(props) {
  return (
    <Svg {...props}>
      <path d="M34 22c-3-5 3-8 0-13M46 20c-3-5 3-8 0-13M58 22c-3-5 3-8 0-13" fill="none" {...thin} opacity=".6" />
      {/* diep bord */}
      <ellipse cx="48" cy="48" rx="40" ry="12" fill="var(--cream-light)" {...L} />
      <path d="M8 48c2 16 18 28 40 28s38-12 40-28" fill="var(--cream-light)" {...L} />
      {/* oranje soep met een romige krul */}
      <ellipse cx="48" cy="48" rx="32" ry="8" fill="var(--carrot)" {...thin} />
      <path d="M34 48c4-4 12-4 14 0s10 4 14 0" fill="none" stroke="var(--cream-light)" strokeWidth="2.6" strokeLinecap="round" />
      {/* sticky tempeh */}
      <path d="M26 44l9-5 3 3-9 5zM56 40l10 2-1 4-10-2z" fill="#8a5a33" {...thin} />
      {/* bosui en pitten */}
      <circle cx="44" cy="44" r="2.2" fill="var(--leaf-light)" {...thin} />
      <circle cx="68" cy="49" r="2.2" fill="var(--leaf-light)" {...thin} />
      <circle cx="36" cy="51" r="2.2" fill="var(--leaf-light)" {...thin} />
      <ellipse cx="56" cy="52" rx="2.6" ry="1.4" fill="var(--leaf)" {...thin} />
      <path d="M20 58c6 7 14 10 22 11" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" opacity=".25" />
    </Svg>
  );
}

/* ---------- Plaattaart ---------- */

export function Plaattaart(props) {
  return (
    <Svg {...props}>
      <g transform="translate(-6 -6) scale(1.13)">
      {/* bladerdeeg met rand, iets schuin van boven */}
      <path d="M10 30l70-8 8 40-72 10z" fill="#e9c27a" {...L} />
      <path d="M18 34l56-6 6 30-58 8z" fill="#f4e3b8" {...thin} />
      {/* pompoen halve maantjes */}
      <path d="M26 40c4-5 11-5 14 0z" fill="var(--carrot)" {...thin} />
      <path d="M50 36c4-5 11-5 14 0z" fill="var(--carrot)" {...thin} />
      <path d="M34 56c4-5 11-5 14 0z" fill="var(--carrot)" {...thin} />
      <path d="M58 52c4-5 11-5 14 0z" fill="var(--carrot)" {...thin} />
      {/* prei-ringen en spruitjes */}
      <circle cx="44" cy="46" r="3.6" fill="none" stroke="var(--leaf-light)" strokeWidth="2.6" />
      <circle cx="68" cy="42" r="3.6" fill="none" stroke="var(--leaf-light)" strokeWidth="2.6" />
      <circle cx="28" cy="52" r="4" fill="var(--leaf)" {...thin} />
      <circle cx="56" cy="46" r="4" fill="var(--leaf)" {...thin} />
      {/* feta en pecan */}
      <rect x="38" y="36" width="5" height="5" rx="1" fill="#fff" {...thin} />
      <rect x="62" y="58" width="5" height="5" rx="1" fill="#fff" {...thin} />
      <rect x="24" y="44" width="4" height="4" rx="1" fill="#fff" {...thin} />
      <ellipse cx="50" cy="58" rx="3" ry="2" fill="#8a5a33" {...thin} />
      <ellipse cx="72" cy="48" rx="3" ry="2" fill="#8a5a33" {...thin} />
      </g>
    </Svg>
  );
}

/* ---------- Overzicht ---------- */

export const RECIPE_ICONS = {
  "buddha-bowl": { label: "Bowl met groente", Icon: BuddhaBowl },
  "poke-bowl": { label: "Pokébowl", Icon: PokeBowl },
  curry: { label: "Curry met blokjes", Icon: SaagPaneer },
  noedels: { label: "Noedels", Icon: Bami },
  tempeh: { label: "Gebakken reepjes", Icon: Tempeh },
  "kroket-salade": { label: "Salade met kroketjes", Icon: AardappelkroketSalade },
  "rijst-bord": { label: "Bord met rijst", Icon: PadKrapow },
  watermeloen: { label: "Watermeloen", Icon: WatermeloenSalade },
  ovenschaal: { label: "Ovenschaal (zoet)", Icon: BakedOats },
  bakplaat: { label: "Bakplaat", Icon: GnocchiTraybake },
  flatbread: { label: "Flatbread", Icon: Flatbread },
  taco: { label: "Taco", Icon: Taco },
  stoofpot: { label: "Stoofpot", Icon: Stoofpot },
  tajine: { label: "Tajine", Icon: Tajine },
  soep: { label: "Soep", Icon: Soep },
  plaattaart: { label: "Plaattaart", Icon: Plaattaart },
};
