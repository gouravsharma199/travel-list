import {useState} from 'react';
import Item from './Item';



export default function PackingList({items, onDelateItem,onTogleItem , onDelateAllItem}){
    const [sortBy,setSortBy] = useState("input");
    
      let sortedItem;
  
      if(sortBy==="input") sortedItem = items;
  
      if(sortBy==="description") {
        sortedItem = items.slice().sort((a,b)=>a.description.localeCompare(b.descriptiond));
      }
  
      if(sortBy==="packed"){
        sortedItem = items.slice().sort((a,b)=>Number(a.packed)-Number(b.packed));
      }
      
      // function handleClear(){
      //   setItems((item)=>item.id=false)
        
      // }
  
  
    return <div className="list">
      <ul >
       {sortedItem.map(item=>(<Item  item={item} key={item.id} onDelateItem={onDelateItem} onTogleItem={onTogleItem}/>))}
      </ul>
      <div className="actions" >
        <select  value={sortBy} onChange={(e)=>(setSortBy(e.target.value))}>
  
          <option value="input" > Sort by input order</option>
          <option value="description" > Sort by description order</option>
          <option value="packed" > Sort by packed order</option>
  
        </select>
        <button onClick={()=>onDelateAllItem()}>Clear list</button>
      </div>
      
    </div>
  }
  