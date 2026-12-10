
import { useState } from 'react'
import './App.css'
// import Preloader from './components/Preloader'
import Preloader2 from './components/Preloader2'
import Navbar from './components/Navbar'
import Home from './pages/Home'

function App() {
  const [preloaderDone, setPreloaderDone] = useState(false)

  return (
    <>
      {/* {!preloaderDone && <Preloader onFinish={() => setPreloaderDone(true)} />} */}
      {!preloaderDone && <Preloader2 onFinish={() => setPreloaderDone(true)} />}
      <Navbar />
      <Home />
    </>
  )
}

export default App
