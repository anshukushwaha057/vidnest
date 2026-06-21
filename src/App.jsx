import { useState } from 'react'
import UnderConstruction from './components/UnderConstruction.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <UnderConstruction />
    </>
  )
}

export default App
