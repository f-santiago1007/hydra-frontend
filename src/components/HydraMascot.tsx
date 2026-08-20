/**
 * The `HidraMark` logo (see `AuthShell.tsx`), blown up and damaged — same
 * trunk-and-branch shape, reused as the error-page illustration instead of
 * an unrelated mascot. `lost` snaps one branch into a dashed, fading stub
 * (404: this route trails off into nothing); `blocked` drops a padlock over
 * the fanout node instead (403: the route exists, it's just gated).
 */
export function HydraMascot({ variant }: { variant: 'lost' | 'blocked' }) {
  const blocked = variant === 'blocked'
  const stroke = blocked ? '#ff2b45' : '#39ff14'
  const glow = blocked
    ? 'drop-shadow(0 0 18px rgba(255,43,69,0.35))'
    : 'drop-shadow(0 0 18px rgba(57,255,20,0.35))'

  return (
    <svg
      viewBox="0 0 200 200"
      className="h-36 w-36 animate-mascot-float sm:h-40 sm:w-40"
      style={{ filter: glow }}
      aria-hidden="true"
    >
      <g fill="none" stroke={stroke} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        {/* trunk, running straight through the fanout node */}
        <path d="M100,32 L100,160" />
        {/* upper-left branch */}
        <path d="M100,88 L60,56" />
        {/* lower branches */}
        <path d="M100,120 L64,152" />
        <path d="M100,120 L136,152" />

        {blocked ? (
          <path d="M100,88 L140,56" />
        ) : (
          <>
            {/* upper-right branch snaps off partway and fades into a dashed stub */}
            <path d="M100,88 L118,64" />
            <path d="M118,64 L140,56" strokeDasharray="3 6" opacity={0.35} />
            <circle cx={140} cy={56} r={4} opacity={0.35} strokeWidth={3} />
            <circle cx={150} cy={44} r={1.6} fill={stroke} stroke="none" opacity={0.5} />
            <circle cx={154} cy={54} r={1.6} fill={stroke} stroke="none" opacity={0.35} />
          </>
        )}
      </g>

      {/* fanout node */}
      <circle cx={100} cy={88} r={9} fill={stroke} />

      {blocked && (
        <g transform="translate(100,88)">
          <rect x={-13} y={-4} width={26} height={22} rx={4} fill="#05070a" stroke={stroke} strokeWidth={4} />
          <path d="M-8,-4 L-8,-11 A8,8 0 0 1 8,-11 L8,-4" fill="none" stroke={stroke} strokeWidth={4} />
          <circle cx={0} cy={7} r={2.4} fill={stroke} />
        </g>
      )}
    </svg>
  )
}
