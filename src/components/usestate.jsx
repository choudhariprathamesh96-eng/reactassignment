import React from 'react'
import { useState } from 'react'

export const Chc = () => {
    const [sent,setSent] = useState('')
    const [chal,setCharLength] = useState(0)
    const [text, setText] = useState(0);

    function handleCount(){
        setCharLength(sent.length)
        setText(sent.split(" ").length)
    }
  return (
    <>
    <div className='container' style={{marginTop:"50px"}}>
    <h2>live character counter</h2>
    <input type='text' placeholder='enter sentence' onChange={((e)=>setSent(e.target.value))}/>
    
        <p>text : {sent}</p>
        <button onClick={()=>handleCount()}>submit</button>
        <p>Character count: {chal}</p>
        <p>Word count: {text}</p>
    </div>
    </>
  )
}

export default Chc