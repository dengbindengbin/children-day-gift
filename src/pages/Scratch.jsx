import { useMemo, useState } from 'react'
import ScratchCard from '../components/ScratchCard.jsx'
import Confetti from '../components/Confetti.jsx'
import Decorations from '../components/Decorations.jsx'
import HiddenRedPacket from '../components/HiddenRedPacket.jsx'

const PRIZES = [
  { emoji: '🎀', name: '素丽小朋友心愿礼物券', desc: '斌哥负责认真挑选' },
  { emoji: '🗓️', name: '不用操心约会券', desc: '路线和好吃的都交给斌哥安排' },
  { emoji: '🧋', name: '下班快乐奶茶券', desc: '随时截图找斌哥兑换' },
  { emoji: '🔍', name: '剧本杀陪玩券', desc: '阵营听你安排' },
  { emoji: '👂', name: '吐槽陪伴券', desc: '60 分钟，不讲大道理' },
]

const BLESSING = `这几个月和你相处下来，感觉很轻松，也很开心。
喜欢你愿意和我分享生活里的小事，
也喜欢我们慢慢认识彼此的节奏。
6.1 不一定只有小朋友能过，
认真生活的大人也值得被哄一下。
素丽，儿童节快乐。`

export default function Scratch({ onBack }) {
  // 进入页面时随机抽一个奖品
  const prize = useMemo(() => PRIZES[Math.floor(Math.random() * PRIZES.length)], [])
  const [revealed, setRevealed] = useState(false)

  return (
    <div className="relative flex min-h-[100dvh] w-full max-w-[420px] flex-col items-center px-7 pb-12 pt-[8vh]">
      <Decorations />
      {revealed && <Confetti />}
      <HiddenRedPacket hint={revealed} />

      <button
        onClick={onBack}
        className="relative z-20 mb-6 self-start rounded-full bg-white/70 px-4 py-1.5 font-round text-sm font-semibold text-cocoa/70 shadow-sm backdrop-blur transition active:scale-95"
      >
        ← 回到首页
      </button>

      <h2 className="relative z-10 text-center font-hand text-2xl font-bold text-cocoa">
        今日限定刮刮乐
      </h2>
      <p className="relative z-10 mt-2 text-center font-round text-sm text-cocoa/55">
        {revealed ? '是你今天的小奖品 🎉' : '刮开超过一半，奖品就出现啦'}
      </p>

      {/* 刮刮卡 */}
      <div className="relative z-10 mt-8 rounded-[2.2rem] bg-white/55 p-3 shadow-[0_22px_46px_-24px_rgba(180,120,130,0.6)] backdrop-blur">
        <ScratchCard
          width={300}
          height={196}
          threshold={0.6}
          onComplete={() => setRevealed(true)}
        >
          {/* 奖品面 */}
          <div className="flex h-full w-full flex-col items-center justify-center rounded-4xl bg-gradient-to-br from-cream via-white to-blush/40 px-6 text-center">
            <span
              className="text-5xl"
              style={revealed ? { animation: 'prize-in 0.7s cubic-bezier(0.22,1,0.36,1) both' } : undefined}
            >
              {prize.emoji}
            </span>
            <p className="mt-3 font-round text-xs font-semibold tracking-[0.25em] text-rose">
              YOU WON
            </p>
            <p className="mt-1 font-hand text-lg font-bold leading-snug text-cocoa">
              {prize.name}
            </p>
            <p className="mt-1 font-round text-sm text-cocoa/60">
              {prize.desc}
            </p>
          </div>
        </ScratchCard>
      </div>

      {/* 兑换说明 */}
      <p
        className="relative z-10 mt-4 text-center font-round text-sm font-semibold text-rose transition-all duration-500"
        style={{ opacity: revealed ? 1 : 0 }}
      >
        📸 截图找斌哥兑换，长期有效。
      </p>

      {/* 揭晓后的祝福 */}
      <div
        className="relative z-10 mt-8 w-full overflow-hidden transition-all duration-700"
        style={{
          maxHeight: revealed ? 520 : 0,
          opacity: revealed ? 1 : 0,
          transform: revealed ? 'translateY(0)' : 'translateY(12px)',
        }}
      >
        <div className="rounded-4xl border border-white/70 bg-white/70 p-6 text-center leading-loose text-cocoa shadow-[0_18px_40px_-22px_rgba(180,120,130,0.5)] backdrop-blur-md">
          <div className="mb-3 font-round text-xs tracking-[0.2em] text-rose">
            ♡ 一点点想对你说的话 ♡
          </div>
          {BLESSING.split('\n').map((line, i) => (
            <p key={i} className={i === BLESSING.split('\n').length - 1 ? 'mt-3 font-hand text-lg font-bold text-rose' : ''}>
              {line}
            </p>
          ))}
        </div>
      </div>
    </div>
  )
}
