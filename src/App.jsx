import { useState } from 'react'
import './App.css'

function App() {
  const color = (rang) => {
    document.body.style.backgroundColor = rang
  }

  return (
    <>
      <div className='container'>
<button onClick={() => color('red')} className='red'>red</button>
<button onClick={() => color('green')} className='green'>green</button>
<button onClick={() => color('blue')} className='blue'>blue</button>
      </div>
       
    </>
  )
}

export default App
