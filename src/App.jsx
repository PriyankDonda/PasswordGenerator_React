import { useCallback, useEffect, useState } from 'react'
import './App.css'

function App() {

  const[length, setLength] = useState(8)
  const[numberInclude, setNumberInclude] = useState(false)
  const[charInclude, setCharInclude] = useState(false)
  const[passowrd, setPassword] = useState("")

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberInclude) str += "0123456789"
    if(charInclude) str += "!@#$%^&*()-=_+[]{}"
    
    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length + 1)
      pass += str[char]
    }

    setPassword(pass)
  }, [length,numberInclude,charInclude,setPassword])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberInclude, charInclude, passwordGenerator])

  return (
    <>
    <h1 className='text-4xl text-center text-white'>Passowrd Generator</h1>
    <div className='w-full text-center max-w-md mx-auto shadow-md rounded-lg px-4 my-8 bg-gray-500 text-orange-500 '>
      <div className='flex shadow rounded-lg overflow-hidden mb-4 py-3'>
        <input type="text" value={passowrd} className='outline-none w-full py-1 px-3 bg-white rounded-l' placeholder='password' readOnly/>
        <button className='outline-none bg-blue-500 text-white py-0.5 px-3 shrink-0'>Copy</button>
      </div>
      <div className='flex gap-x-1 items-center'>
        <input type="range" min={8} max={20} value={length} className='cursor-pointer' onChange={(e) => setLength(e.target.value)}/>
        <label>Length: {length}</label>
        <input type="checkbox" defaultChecked={numberInclude} 
        onChange={() => setNumberInclude(prev => !prev) } />
        <label >Numbers</label>
        <input type="checkbox" defaultChecked={charInclude} 
        onChange={() => setCharInclude(prev => !prev) } />
        <label >Characters</label>
      </div>
    </div>
    </>
  )
}

export default App
