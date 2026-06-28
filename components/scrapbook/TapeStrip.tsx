interface TapeStripProps {
  position?: 'top-left' | 'top-right' | 'top-center' | 'left' | 'right'
  tilt?: number
  color?: string
  className?: string
}

const TAPE_COLORS = [
  'rgba(249,199,132,0.68)',
  'rgba(168,204,232,0.65)',
  'rgba(158,223,176,0.62)',
  'rgba(196,184,232,0.62)',
]

export default function TapeStrip({ position = 'top-left', tilt, color, className = '' }: TapeStripProps) {
  const positionStyles: Record<string, React.CSSProperties> = {
    'top-left':   { top: -11, left: '14%',  transform: `rotate(${tilt ?? -14}deg)` },
    'top-right':  { top: -11, right: '14%', transform: `rotate(${tilt ?? 13}deg)` },
    'top-center': { top: -11, left: '40%',  transform: `rotate(${tilt ?? -3}deg)` },
    'left':       { top: '30%', left: -18,  transform: `rotate(${tilt ?? -90}deg)` },
    'right':      { top: '30%', right: -18, transform: `rotate(${tilt ?? 90}deg)` },
  }

  const resolvedColor = color ?? TAPE_COLORS[Object.keys(positionStyles).indexOf(position) % TAPE_COLORS.length]

  return (
    <span
      aria-hidden="true"
      className={`absolute z-10 block h-[22px] w-[64px] rounded-sm ${className}`}
      style={{
        position: 'absolute',
        background: resolvedColor,
        boxShadow: '0 1px 4px rgba(26,18,6,0.14)',
        borderTop:    `1px solid ${resolvedColor.replace('0.6', '0.35').replace('0.7', '0.4')}`,
        borderBottom: `1px solid ${resolvedColor.replace('0.6', '0.25').replace('0.7', '0.3')}`,
        ...positionStyles[position],
      }}
    />
  )
}
