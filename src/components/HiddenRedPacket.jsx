import { useState } from 'react'
import Confetti from './Confetti.jsx'

// 隐藏红包彩蛋：藏在页面角落，由素丽自己发现并点开。
// 打开时在 61 / 128 / 161 里随机蹦一个金额。
const AMOUNTS = [61, 128, 161]
const GOLD = ['#F6C453', '#FBD98E', '#E8B04B', '#FFE9A8', '#EFA6B4']

const roll = () => AMOUNTS[Math.floor(Math.random() * AMOUNTS.length)]

export default function HiddenRedPacket({ hint }) {
  const [open, setOpen] = useState(false)
  const [amount, setAmount] = useState(AMOUNTS[0])
  const [discovered, setDiscovered] = useState(false)

  const openPacket = () => {
    setAmount(roll())
    setOpen(true)
    setDiscovered(true)
  }

  // 刮完刮刮乐后、且还没被发现时，轻轻发光提示一下
  const showHint = hint && !discovered

  return (
    <>
      {/* 藏在角落的小红包 */}
      <button
        onClick={openPacket}
        aria-label="一个藏起来的小红包"
        className="fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-2xl text-2xl transition-all duration-500"
        style={{
          opacity: showHint ? 1 : 0.5,
          transform: showHint ? 'scale(1)' : 'scale(0.82) rotate(-8deg)',
          animation: showHint ? 'bob 1.6s ease-in-out infinite' : undefined,
          filter: showHint ? 'drop-shadow(0 6px 12px rgba(220,120,120,0.5))' : 'none',
        }}
      >
        {showHint && (
          <span className="absolute inset-0 -z-10 animate-ping rounded-2xl bg-rose/40" />
        )}
        🧧
      </button>

      {/* 发现提示气泡 */}
      {showHint && (
        <div className="animate-pop-in fixed bottom-[4.7rem] right-4 z-40 rounded-full bg-white/85 px-3 py-1 font-round text-xs text-rose shadow backdrop-blur">
          咦，这里好像还藏着什么…
        </div>
      )}

      {/* 打开后的弹层 */}
      {open && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center px-8"
          onClick={() => setOpen(false)}
        >
          <div className="absolute inset-0 bg-cocoa/30 backdrop-blur-sm" />
          <Confetti colors={GOLD} count={34} />
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[300px] overflow-hidden rounded-[2rem] px-7 pb-7 pt-9 text-center text-white shadow-[0_24px_50px_-18px_rgba(180,80,90,0.7)]"
            style={{
              background:
                'linear-gradient(160deg, #EE9091 0%, #E0717C 60%, #D85F6E 100%)',
              animation: 'prize-in 0.6s cubic-bezier(0.22,1,0.36,1) both',
            }}
          >
            {/* 金色封口圆章 */}
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-butter to-[#E8B04B] text-2xl shadow-inner">
              🧧
            </div>
            <p className="font-round text-[0.7rem] font-semibold tracking-[0.35em] text-butter">
              HIDDEN · 隐藏红包
            </p>
            <p className="mt-2 font-hand text-5xl font-bold leading-none drop-shadow">
              {amount}
              <span className="ml-1 align-baseline text-xl">元</span>
            </p>
            <p className="mt-3 font-hand text-sm text-white/90">
              看你今天心情蹦出来的~
            </p>
            <p className="mt-4 rounded-full bg-white/15 px-3 py-1.5 font-round text-xs text-butter">
              📸 截图找斌哥兑换，长期有效。
            </p>
            <div className="mt-5 flex items-center justify-center gap-4">
              <button
                onClick={() => setAmount(roll())}
                className="font-round text-xs text-white/75 underline-offset-2 hover:underline"
              >
                再蹦一个
              </button>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full bg-white px-6 py-2 font-round text-sm font-bold text-rose shadow active:scale-95"
              >
                收下啦~
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
