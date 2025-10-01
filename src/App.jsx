
import { useEffect, useState } from 'react'

import './App.css'

function App() {
  let [clock,setsclock]=useState("")
  let [time , setstime]= useState('')
  useEffect(() => {
    setInterval(()=>{
      setsclock(clock = new Date().toLocaleDateString())
      setstime(time =new Date().toLocaleTimeString())
     
    },1000)



    
  
  }, )
  



  return (
    <>
    
    <div className='clock'>
      <h1>This clock shows timing in Pakistan</h1> 
    <h2>{clock} {time}</h2>


    </div>

   

    </>
  )
}

export default App
