'use client'
export default function Spotlight({ radius = 110, color = '#c7ff43', paused = false }) {
  return (
    <div
      style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center' }}
      onPointerMove={(e) => {
        if (paused) return
        const el = e.currentTarget.firstElementChild as HTMLElement
        const r = el.getBoundingClientRect()
        el.style.setProperty('--point', e.clientX - r.left + 'px ' + (e.clientY - r.top) + 'px')
      }}
    >
      <div
        style={{
          width: '68%',
          height: '60%',
          padding: 2,
          borderRadius: 4,
          background:
            'radial-gradient(' + radius + 'px circle at var(--point,28% 0%),' + color + ',#343538)',
        }}
      >
        <div
          style={{
            height: '100%',
            display: 'grid',
            placeItems: 'center',
            background: '#0b0c0de8',
            fontSize: 24,
          }}
        >
          ✳
        </div>
      </div>
    </div>
  )
}
