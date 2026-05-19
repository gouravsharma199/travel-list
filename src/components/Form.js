import { useState } from "react";




export default function Form({ onAddItem , onDelateItem}){
    const [description,setDescription] = useState("");
    const [quantity,setQuantity] = useState(1);
    
      function handleSubmit(e){
        e.preventDefault();
    
        if(!description) return;
    
        const newItem = {
          description,quantity,id : Date.now(),packed:false
        };
    
        console.log(newItem);
        onAddItem(newItem);
        setDescription("");
        setQuantity(1);
      }
       
      return (<div  className="add-form" onClick={handleSubmit}>
    
        <h3>
          What do you need for your 😍 trip?
        </h3>
        <select value={quantity} key={quantity}  onChange={(e)=>setQuantity(Number(e.target.value))}>
         
    
          {
            Array.from({length:20},(_,i)=>
            i+1).map((num)=>
            (<option value={num} key={num} >{num}</option>))}
        </select>
        <input type="text" placeholder="...item" value={description} onChange={(e)=>setDescription(e.target.value)}/>
        <button>add</button>
      </div>)
    }