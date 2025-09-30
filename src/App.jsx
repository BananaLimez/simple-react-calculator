import { useState } from 'react'
import Calculator from './components/Calculator'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="h-[100vh] w-[100%] bg-gray-500 flex justify-center items-center">
        <Calculator />
      </div>
    </>
  )
}

export default App
