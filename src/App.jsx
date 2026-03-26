import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Effect from './Test/Effect'
import Resize from './Test/Resize'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Effect />
    <Resize />
    </>
  )
}

export default App
