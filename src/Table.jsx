import React, { useState } from "react"; 
import Tablerow from "./Tablerow";



function Table(){
let [num, setnum] = useState(2);
let [upto, setUpto]=useState(10);

  function handleNumchange(event) {
    const newNum= +event.target.value;

   setnum(newNum)
  }

  function handleUptochange(event) {
    const newUpto= +event.target.value;

   setUpto(newUpto)
  }

  return (
    <div>
        <div className="flex flex-col">
            <input onChange={handleNumchange} value={num} className="bg-slate-400 border rounded-lg"/>
            <input onChange={handleUptochange} value={upto} className="bg-slate-400 border rounded-lg"/>  
        </div>
    
    <div className="text-indigo-700 ml-2">
     {upto.map(function(Index){
        return
        <Tablerow num={num} Index={newUpto}/>})};
    </div>
    </div>
  )
}

export default Table;