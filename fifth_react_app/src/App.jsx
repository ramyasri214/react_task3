import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const name="Ramya"

  return (
    <>
  
    <h4>This Is React Application</h4>
    <h3> welocme to React Workplace</h3>
    <h2>Hi {name} this is your Team Lead</h2>
    <li>Hiii</li>
    <li>This is</li>
    <li>Ramya</li>
    </>
  )
}

export default App
