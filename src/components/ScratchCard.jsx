import { useEffect, useRef, useState } from 'react'

/**
 * canvas 刮刮乐涂层。
 * - 支持手指 / 鼠标滑动刮开
 * - 刮开比例超过 threshold（默认 0.6）时触发 onComplete，并让涂层柔和淡出
 */
export default function ScratchCard({
  width = 300,
  height = 200,
  threshold = 0.6,
  onComplete,
  children,
}) {
  const canvasRef = useRef(null)
  const drawingRef = useRef(false)
  const lastRef = useRef(null)
  const finishedRef = useRef(false)
  const [revealed, setRevealed] = useState(false)

  // 初始化涂层
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const dpr = window.devicePixelRatio || 1

    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)

    // 银灰带一点珠光质感的涂层
    const grad = ctx.createLinearGradient(0, 0, width, height)
    grad.addColorStop(0, '#cfcad9')
    grad.addColorStop(0.5, '#bcc6d6')
    grad.addColorStop(1, '#c8cdd9')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, width, height)

    // 涂层上的小提示文字
    ctx.fillStyle = 'rgba(90,80,90,0.55)'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '600 17px Quicksand, "LXGW WenKai", sans-serif'
    ctx.fillText('用手指刮一刮', width / 2, height / 2 - 12)
    ctx.font = '20px "LXGW WenKai", sans-serif'
    ctx.fillText('✦  今日限定  ✦', width / 2, height / 2 + 16)

    ctx.globalCompositeOperation = 'destination-out'
  }, [width, height])

  const pointerPos = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const point = e.touches ? e.touches[0] : e
    return {
      x: ((point.clientX - rect.left) / rect.width) * width,
      y: ((point.clientY - rect.top) / rect.height) * height,
    }
  }

  const scratch = (x, y) => {
    const ctx = canvasRef.current.getContext('2d')
    const radius = 20
    ctx.beginPath()
    ctx.arc(x, y, radius, 0, Math.PI * 2)
    ctx.fill()
    // 把上一个点和当前点连起来，避免快速滑动留下断点
    if (lastRef.current) {
      ctx.lineWidth = radius * 2
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(lastRef.current.x, lastRef.current.y)
      ctx.lineTo(x, y)
      ctx.stroke()
    }
    lastRef.current = { x, y }
  }

  const clearedRatio = () => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height)
    let clear = 0
    let total = 0
    // 每隔若干像素采样一次，足够准确又省性能
    for (let i = 3; i < data.length; i += 4 * 24) {
      total++
      if (data[i] === 0) clear++
    }
    return total ? clear / total : 0
  }

  const maybeFinish = () => {
    if (finishedRef.current) return
    if (clearedRatio() >= threshold) {
      finishedRef.current = true
      setRevealed(true)
      onComplete && onComplete()
    }
  }

  const start = (e) => {
    if (finishedRef.current) return
    drawingRef.current = true
    lastRef.current = null
    const { x, y } = pointerPos(e)
    scratch(x, y)
  }

  const move = (e) => {
    if (!drawingRef.current || finishedRef.current) return
    e.preventDefault()
    const { x, y } = pointerPos(e)
    scratch(x, y)
  }

  const end = () => {
    if (!drawingRef.current) return
    drawingRef.current = false
    lastRef.current = null
    maybeFinish()
  }

  return (
    <div
      className="relative select-none overflow-hidden rounded-4xl"
      style={{ width, height }}
    >
      {/* 奖品层（在涂层之下） */}
      <div className="absolute inset-0">{children}</div>

      {/* canvas 涂层 */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full touch-none transition-opacity duration-700"
        style={{
          opacity: revealed ? 0 : 1,
          cursor: revealed ? 'default' : 'grab',
          pointerEvents: revealed ? 'none' : 'auto',
        }}
        onMouseDown={start}
        onMouseMove={move}
        onMouseUp={end}
        onMouseLeave={end}
        onTouchStart={start}
        onTouchMove={move}
        onTouchEnd={end}
      />
    </div>
  )
}
