// 奖品揭晓时撒一阵柔和的彩色纸屑，纯 CSS，自动消失。
const COLORS = ['#F3A7B6', '#AFD7E6', '#FBD98E', '#CBE9D6', '#EFA6B4']

export default function Confetti({ count = 28, colors = COLORS }) {
  const pieces = Array.from({ length: count }, (_, i) => {
    const left = Math.random() * 100
    const delay = Math.random() * 0.6
    const dur = 2.4 + Math.random() * 1.6
    const size = 6 + Math.random() * 6
    const color = colors[i % colors.length]
    const round = Math.random() > 0.5
    return (
      <span
        key={i}
        className="absolute top-0 block"
        style={{
          left: `${left}%`,
          width: size,
          height: round ? size : size * 0.5,
          background: color,
          borderRadius: round ? '50%' : '2px',
          animation: `confetti-fall ${dur}s ease-in ${delay}s forwards`,
        }}
      />
    )
  })
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces}
    </div>
  )
}
