import './App.css'
import Menu from './components/Menu'
import { useState } from 'react'
import Tabla from './components/Tabla'
import Componet from './components/Componet'

function App() {
  const [count, setCount] = useState(0)

  return (
   <div>
     <h1>hola</h1>
    <Menu></Menu>
    <Menu></Menu>
    <Tabla></Tabla>
    <Componet></Componet>
    
   </div>
  )
}

export default App
