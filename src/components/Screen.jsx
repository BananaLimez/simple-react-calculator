import React from 'react'

function Screen({output}) {

  return (
    <div className="w-[85%] h-[15%] bg-gray-400 rounded-lg m-6 flex justify-end items-center p-4">
        <p className='text-5xl text-gray-600 calculator-font'>{output}</p>
    </div>
  )
}

export default Screen