// 轻盈的氛围装饰：漂浮气球、闪烁星星、糖果。纯 CSS 动画，刻意保持克制。

const BALLOONS = [
  { left: '8%', color: '#F3A7B6', size: 38, delay: 0, dur: 17, drift: '22px' },
  { left: '24%', color: '#AFD7E6', size: 30, delay: 4, dur: 21, drift: '-16px' },
  { left: '70%', color: '#FBD9A0', size: 34, delay: 2, dur: 19, drift: '14px' },
  { left: '86%', color: '#C7E7D2', size: 28, delay: 7, dur: 23, drift: '-20px' },
  { left: '52%', color: '#EFA6B4', size: 24, delay: 10, dur: 25, drift: '18px' },
]

function Balloon({ left, color, size, delay, dur, drift }) {
  return (
    <div
      className="pointer-events-none absolute bottom-0"
      style={{
        left,
        '--drift': drift,
        animation: `floatUp ${dur}s linear ${delay}s infinite`,
      }}
    >
      <div
        style={{
          width: size,
          height: size * 1.22,
          background: `radial-gradient(circle at 32% 28%, rgba(255,255,255,0.85), ${color} 62%)`,
          borderRadius: '50% 50% 48% 48% / 56% 56% 44% 44%',
          boxShadow: `inset -3px -5px 8px rgba(0,0,0,0.06)`,
        }}
      />
      {/* 气球的小结 + 线 */}
      <div
        className="mx-auto"
        style={{
          width: 0,
          height: 0,
          borderLeft: '4px solid transparent',
          borderRight: '4px solid transparent',
          borderTop: `7px solid ${color}`,
        }}
      />
      <div
        className="mx-auto"
        style={{
          width: 1,
          height: size * 0.9,
          background: 'rgba(140,120,120,0.35)',
        }}
      />
    </div>
  )
}

const STARS = [
  { top: '12%', left: '14%', size: 16, delay: 0 },
  { top: '20%', left: '82%', size: 12, delay: 1.2 },
  { top: '38%', left: '8%', size: 10, delay: 2.1 },
  { top: '30%', left: '60%', size: 14, delay: 0.6 },
  { top: '64%', left: '88%', size: 12, delay: 1.6 },
  { top: '74%', left: '18%', size: 14, delay: 2.6 },
  { top: '50%', left: '92%', size: 9, delay: 3.1 },
  { top: '84%', left: '50%', size: 11, delay: 1.9 },
]

function Star({ top, left, size, delay }) {
  return (
    <svg
      className="pointer-events-none absolute"
      style={{
        top,
        left,
        animation: `twinkle 3.4s ease-in-out ${delay}s infinite`,
      }}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z"
        fill="#FBD98E"
      />
    </svg>
  )
}

const CANDIES = [
  { top: '16%', left: '40%', tilt: '-12deg', c1: '#F3A7B6', c2: '#fff' },
  { top: '58%', left: '6%', tilt: '20deg', c1: '#AFD7E6', c2: '#fff' },
  { top: '70%', left: '74%', tilt: '-8deg', c1: '#FBD9A0', c2: '#fff' },
]

function Candy({ top, left, tilt, c1, c2 }) {
  return (
    <div
      className="pointer-events-none absolute"
      style={{ top, left, '--tilt': tilt, animation: 'bob 5s ease-in-out infinite' }}
    >
      <div className="relative flex items-center">
        <span style={triangle(c1, 'left')} />
        <span
          style={{
            display: 'block',
            width: 18,
            height: 18,
            borderRadius: '50%',
            background: `repeating-linear-gradient(135deg, ${c1} 0 4px, ${c2} 4px 8px)`,
            boxShadow: 'inset -2px -2px 3px rgba(0,0,0,0.06)',
          }}
        />
        <span style={triangle(c1, 'right')} />
      </div>
    </div>
  )
}

function triangle(color, dir) {
  const base = {
    width: 0,
    height: 0,
    borderTop: '5px solid transparent',
    borderBottom: '5px solid transparent',
  }
  return dir === 'left'
    ? { ...base, borderRight: `9px solid ${color}` }
    : { ...base, borderLeft: `9px solid ${color}` }
}

export default function Decorations() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {STARS.map((s, i) => (
        <Star key={`s${i}`} {...s} />
      ))}
      {CANDIES.map((c, i) => (
        <Candy key={`c${i}`} {...c} />
      ))}
      {BALLOONS.map((b, i) => (
        <Balloon key={`b${i}`} {...b} />
      ))}
    </div>
  )
}
