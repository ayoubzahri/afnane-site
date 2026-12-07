import { useId } from "react";

/**
 * Touche marocaine, discrète : l'étoile à huit branches (khatam) des zelliges,
 * tracée en filet fin. Toujours décorative (aria-hidden).
 */
export function Khatam({ size = 12, className }: { size?: number; className?: string }) {
  // Deux carrés superposés, pleins : la silhouette de l'étoile reste nette même en petit.
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <rect x="5" y="5" width="14" height="14" />
        <rect x="5" y="5" width="14" height="14" transform="rotate(45 12 12)" />
      </g>
    </svg>
  );
}

/** Trame de zellige en filet (étoiles à huit branches reliées), couleur = currentColor. */
export function ZelligePattern({ className, tile = 64 }: { className?: string; tile?: number }) {
  const id = useId().replace(/:/g, "");
  const s = tile;
  const c = s / 2;
  const r = s * 0.2; // demi-côté des carrés de l'étoile
  return (
    <svg className={className} aria-hidden="true" focusable="false" width="100%" height="100%">
      <defs>
        <pattern id={`z${id}`} width={s} height={s} patternUnits="userSpaceOnUse">
          <g fill="none" stroke="currentColor" strokeWidth="1">
            <rect x={c - r} y={c - r} width={r * 2} height={r * 2} />
            <rect x={c - r} y={c - r} width={r * 2} height={r * 2} transform={`rotate(45 ${c} ${c})`} />
            {/* Liens vers les étoiles voisines : croix et diagonales */}
            <path
              d={`M${c} 0V${c - r * 1.414} M${c} ${s}V${c + r * 1.414} M0 ${c}H${c - r * 1.414} M${s} ${c}H${c + r * 1.414}
                 M0 0L${c - r} ${c - r} M${s} 0L${c + r} ${c - r} M0 ${s}L${c - r} ${c + r} M${s} ${s}L${c + r} ${c + r}`}
            />
            <circle cx={c} cy={c} r={r * 0.45} />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#z${id})`} />
    </svg>
  );
}

/** Frise fine (une rangée d'étoiles) pour séparer deux zones, comme une bordure de zellige. */
export function ZelligeBand({ className }: { className?: string }) {
  return (
    <div className={`zellige-band${className ? " " + className : ""}`} aria-hidden="true">
      <ZelligePattern tile={28} />
    </div>
  );
}
