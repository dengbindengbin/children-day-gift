import Decorations from '../components/Decorations.jsx'

export default function Home({ onOpen }) {
  return (
    <div className="relative flex min-h-[100dvh] w-full max-w-[420px] flex-col items-center px-7 pb-12 pt-[12vh]">
      <Decorations />

      {/* 顶部小标签 */}
      <div
        className="animate-pop-in mb-6 rounded-full bg-white/70 px-4 py-1 font-round text-xs font-semibold tracking-[0.2em] text-rose shadow-sm backdrop-blur"
        style={{ animationDelay: '0.05s' }}
      >
        HAPPY CHILDREN'S DAY · 6.1
      </div>

      {/* 主标题 */}
      <h1
        className="animate-pop-in relative z-10 text-center font-hand text-[2rem] font-bold leading-snug text-cocoa"
        style={{ animationDelay: '0.18s' }}
      >
        素丽小朋友，
        <br />
        儿童节快乐呀
        <span className="ml-1 inline-block animate-[bob_3s_ease-in-out_infinite]">
          🎈
        </span>
      </h1>

      {/* 文案卡片 */}
      <div
        className="animate-pop-in relative z-10 mt-8 w-full rounded-4xl border border-white/70 bg-white/65 p-6 text-center text-[1.02rem] leading-loose text-cocoa shadow-[0_18px_40px_-22px_rgba(180,120,130,0.5)] backdrop-blur-md"
        style={{ animationDelay: '0.32s' }}
      >
        <p>
          虽然你平时很独立，
          <br />
          也总是把自己照顾得很好，
        </p>
        <p className="mt-3">
          但今天允许你做一天
          <br />
          不用那么懂事的小朋友。
        </p>
        <p className="mt-3 text-rose">
          愿你工作再忙，
          <br />
          也能有很多轻松开心的小瞬间。
        </p>
      </div>

      {/* 按钮 */}
      <button
        onClick={onOpen}
        className="animate-pop-in group relative z-10 mt-10 w-full overflow-hidden rounded-full bg-gradient-to-r from-rose to-blush px-8 py-4 font-round text-lg font-bold text-white shadow-[0_14px_28px_-10px_rgba(239,166,180,0.9)] transition-transform duration-200 active:scale-[0.97]"
        style={{ animationDelay: '0.5s' }}
      >
        <span className="relative z-10">🎁 点击领取儿童节惊喜</span>
        {/* 划过的高光 */}
        <span
          className="absolute inset-0 z-0 opacity-70"
          style={{
            background:
              'linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.55) 50%, transparent 70%)',
            backgroundSize: '220% 100%',
            animation: 'shimmer 3.4s linear infinite',
          }}
        />
      </button>

      <p
        className="animate-pop-in relative z-10 mt-5 font-round text-xs text-cocoa/50"
        style={{ animationDelay: '0.66s' }}
      >
        ✦ 轻轻点一下，有惊喜 ✦
      </p>
    </div>
  )
}
