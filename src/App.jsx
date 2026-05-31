import { useState } from 'react'
import Home from './pages/Home.jsx'
import Scratch from './pages/Scratch.jsx'
import MusicPlayer from './components/MusicPlayer.jsx'

export default function App() {
  const [view, setView] = useState('home') // 'home' | 'scratch'
  const [musicOn, setMusicOn] = useState(false)

  const openScratch = () => {
    setMusicOn(true) // 点开刮刮乐时顺便奏起音乐（满足浏览器手势要求）
    setView('scratch')
  }

  return (
    <>
      <MusicPlayer playing={musicOn} onToggle={() => setMusicOn((v) => !v)} />
      <div key={view} className="w-full animate-pop-in">
        {view === 'home' ? (
          <Home onOpen={openScratch} />
        ) : (
          <Scratch onBack={() => setView('home')} />
        )}
      </div>
    </>
  )
}
