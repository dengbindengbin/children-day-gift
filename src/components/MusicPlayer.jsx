import { useEffect, useRef } from 'react'

/**
 * 背景音乐播放器。
 *
 * 优先级：
 *  1. 若 public/music/bg.mp3 存在（你自己的六一歌曲），以音量 0.35 循环播放它；
 *  2. 否则用 Web Audio 合成一段温柔的「音乐盒」版《小星星 / 一闪一闪亮晶晶》循环兜底。
 *
 * 不自动播放：浏览器也要求声音必须由用户手势触发，
 * 因此首次播放发生在点击「点击领取儿童节惊喜」或右上角开关之后。
 */

// 音名 -> 频率(Hz)
const F = { C: 261.63, D: 293.66, E: 329.63, F: 349.23, G: 392.0, A: 440.0, R: 0 }

// 《小星星》主旋律：[频率, 拍数]，R 为休止
const MELODY = [
  [F.C, 1], [F.C, 1], [F.G, 1], [F.G, 1], [F.A, 1], [F.A, 1], [F.G, 2],
  [F.F, 1], [F.F, 1], [F.E, 1], [F.E, 1], [F.D, 1], [F.D, 1], [F.C, 2],
  [F.G, 1], [F.G, 1], [F.F, 1], [F.F, 1], [F.E, 1], [F.E, 1], [F.D, 2],
  [F.G, 1], [F.G, 1], [F.F, 1], [F.F, 1], [F.E, 1], [F.E, 1], [F.D, 2],
  [F.C, 1], [F.C, 1], [F.G, 1], [F.G, 1], [F.A, 1], [F.A, 1], [F.G, 2],
  [F.F, 1], [F.F, 1], [F.E, 1], [F.E, 1], [F.D, 1], [F.D, 1], [F.C, 2],
  [F.R, 2],
]

const BEAT = 0.5 // 每拍秒数（约 120bpm 的轻柔感）

export default function MusicPlayer({ playing, onToggle }) {
  const ctxRef = useRef(null)
  const masterRef = useRef(null)
  const timerRef = useRef(null)
  const noteIdxRef = useRef(0)
  const nextTimeRef = useRef(0)
  const audioRef = useRef(null)
  const fileFailedRef = useRef(false)

  // 准备好用户自带的 public/music/bg.mp3
  useEffect(() => {
    const a = new Audio()
    a.src = `${import.meta.env.BASE_URL}music/bg.mp3`
    a.loop = true
    a.volume = 0.35
    a.preload = 'auto'
    // 只有文件真的加载失败时才标记，转用内置音乐盒兜底
    a.addEventListener('error', () => {
      fileFailedRef.current = true
    })
    audioRef.current = a
    return () => {
      a.pause()
    }
  }, [])

  // 合成一颗「音乐盒」音
  const pluck = (ctx, master, time, freq, dur) => {
    if (!freq) return
    const osc = ctx.createOscillator()
    const osc2 = ctx.createOscillator()
    const g = ctx.createGain()
    osc.type = 'triangle'
    osc2.type = 'sine'
    osc.frequency.value = freq
    osc2.frequency.value = freq * 2 // 加一点高八度泛音，更像八音盒
    g.gain.setValueAtTime(0.0001, time)
    g.gain.exponentialRampToValueAtTime(0.22, time + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(dur * BEAT * 0.9, 0.18))
    const g2 = ctx.createGain()
    g2.gain.value = 0.35
    osc.connect(g)
    osc2.connect(g2).connect(g)
    g.connect(master)
    osc.start(time)
    osc2.start(time)
    osc.stop(time + dur * BEAT)
    osc2.stop(time + dur * BEAT)
  }

  const startSynth = () => {
    let ctx = ctxRef.current
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)()
      ctxRef.current = ctx
      const master = ctx.createGain()
      master.gain.value = 0.5
      master.connect(ctx.destination)
      masterRef.current = master
    }
    ctx.resume()
    noteIdxRef.current = 0
    nextTimeRef.current = ctx.currentTime + 0.08

    const scheduler = () => {
      const c = ctxRef.current
      while (nextTimeRef.current < c.currentTime + 0.2) {
        const [freq, dur] = MELODY[noteIdxRef.current]
        pluck(c, masterRef.current, nextTimeRef.current, freq, dur)
        nextTimeRef.current += dur * BEAT
        noteIdxRef.current = (noteIdxRef.current + 1) % MELODY.length
      }
    }
    scheduler()
    timerRef.current = setInterval(scheduler, 40)
  }

  const stopSynth = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
    if (ctxRef.current) ctxRef.current.suspend()
  }

  // 根据 playing 切换
  useEffect(() => {
    if (playing) {
      const a = audioRef.current
      if (a && !fileFailedRef.current) {
        // 优先播放你放的 bg.mp3，只有播放失败才退回内置音乐盒
        a.play()
          .then(() => stopSynth())
          .catch(() => startSynth())
      } else {
        startSynth()
      }
    } else {
      if (audioRef.current) audioRef.current.pause()
      stopSynth()
    }
  }, [playing])

  useEffect(() => {
    return () => {
      stopSynth()
      if (audioRef.current) audioRef.current.pause()
    }
  }, [])

  return (
    <button
      onClick={onToggle}
      aria-label={playing ? '关闭音乐' : '播放音乐'}
      className="fixed right-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/70 text-lg shadow-md backdrop-blur transition active:scale-90"
    >
      {/* 播放时的呼吸光环 */}
      {playing && (
        <span className="absolute inset-0 animate-ping rounded-full bg-rose/30" />
      )}
      <span className="relative">{playing ? '🎵' : '🔈'}</span>
    </button>
  )
}
