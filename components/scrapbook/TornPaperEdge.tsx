interface TornPaperEdgeProps {
  position?: 'top' | 'bottom'
  color?: string
  className?: string
}

export default function TornPaperEdge({
  position = 'bottom',
  color = '#F4ECD8',
  className = '',
}: TornPaperEdgeProps) {
  const path = position === 'bottom'
    ? 'M0,32 C80,0 160,64 240,32 C320,0 400,48 480,24 C560,0 640,56 720,32 C800,8 880,48 960,32 C1040,16 1120,56 1200,32 C1280,8 1360,48 1440,32 L1440,80 L0,80 Z'
    : 'M0,48 C80,80 160,16 240,48 C320,80 400,32 480,56 C560,80 640,24 720,48 C800,72 880,32 960,48 C1040,64 1120,24 1200,48 C1280,72 1360,32 1440,48 L1440,0 L0,0 Z'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 right-0 ${position === 'bottom' ? 'bottom-0' : 'top-0'} overflow-hidden ${className}`}
      style={{ height: 80, zIndex: 2 }}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <path d={path} fill={color} />
      </svg>
    </div>
  )
}
