/** Bespoke pixel-art SVG scenes on crisp integer grids matching BRB's moss/honey/forest palette. */

export function SignalHorizonScene() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-28 w-full opacity-55 sm:h-36"
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      viewBox="0 0 120 28"
    >
      {/* Distant ridge */}
      <path
        d="M0 28V19h8v-2h10v-2h8v2h10v2h12v-3h9v-2h7v2h9v3h14v-2h8v-3h9v2h7v3h9v9z"
        fill="#1b2d1f"
      />
      {/* Mid ridge */}
      <path
        d="M0 28V22h6v-2h9v2h11v-1h8v2h14v-2h10v2h12v-2h9v1h11v-2h8v2h13v-1h9v7z"
        fill="#223826"
      />
      {/* Tiny pixel pines */}
      {[10, 14, 29, 32, 49, 68, 71, 88, 92, 108].map((x, i) => {
        const y = i % 2 === 0 ? 15 : 16;
        return (
          <g fill={i % 3 === 0 ? "#3d6b45" : "#2f5637"} key={x}>
            <rect height="2" width="1" x={x + 1} y={y} />
            <rect height="2" width="3" x={x} y={y + 2} />
            <rect height="2" width="5" x={x - 1} y={y + 4} />
            <rect fill="#18271b" height="2" width="1" x={x + 1} y={y + 6} />
          </g>
        );
      })}
      {/* Floating signal pips */}
      {[
        [18, 8, "#7fd491"],
        [40, 5, "#e5b95b"],
        [63, 7, "#7fd491"],
        [83, 4, "#e5b95b"],
        [102, 9, "#7fd491"],
      ].map(([x, y, fill]) => (
        <g key={`${x}-${y}`}>
          <rect
            fill={fill as string}
            height="1.5"
            opacity="0.85"
            width="1.5"
            x={x as number}
            y={y as number}
          />
          <rect
            fill={fill as string}
            height="1"
            opacity="0.3"
            width="1"
            x={(x as number) + 0.25}
            y={(y as number) + 2.5}
          />
        </g>
      ))}
    </svg>
  );
}
