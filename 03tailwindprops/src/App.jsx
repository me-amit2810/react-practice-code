import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './components/Card'
import Card2 from './components/Card2'
import Card5 from './components/Card5'

function App() {
  const [count, setCount] = useState(0)
  const [data, setData] = useState(0)
  let myObj = {
    username: "coders",
    age: 26
  }
  return (
    <>
     <Card className="text-red-600" username="chaiorcode" someobj={myObj}/>
     <Card username="Hitesh"/>
     <Card2 somedata="hello" data2="hiiii"/>
     <input type="text" className='bg-amber-500' onChange={()=>setData(e.current.value)}/>

    <Card5 props="bg-red-100"/>
    <Card5 props="bg-red-600"/>
    
    </>
  )
}

export default App
