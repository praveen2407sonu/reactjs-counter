
import { useState } from 'react'
import './App.css'

function App() {
 
const [counter , setCounter]=useState(0);
const [showPopup, setShowPopup]=useState(false);
const [message,setMessage]=useState("");


 const addValue =()=>{
 
   setCounter((value)=>{
    if(value===20){
      setMessage("Maximum limit 20 reached!");
      setShowPopup(true);
     return value;
    }
     return value+1;
     
    
   })
   
 }
  const removeValue =()=>{
    setCounter((value)=>{
    if (value===0)
      {
    setMessage("Maximum limit 20 reached!") 
    setShowPopup(true);
     return value;
  
    }
         return value-1;
    })
  }
  const reset=()=>{
    setCounter(0)
  }   

   const closePopup = () => {
    setShowPopup(false);
  }
  return (
    <>
     <h1>reactjs
     </h1>
    <h2>counter value:{counter}</h2>
    <button onClick={addValue}>Add Value</button> <br/>
    <button onClick={removeValue}>Remove Value</button>
    <br />
    <button onClick={reset}>Reset</button>
     
  {showPopup && (
        <div className="popup-overlay">
          <div className="popup-box">
            <p>{message}</p>
            <button onClick={closePopup}>Close</button>
          </div>
        </div>
      )}

    </>
  )
}

export default App
