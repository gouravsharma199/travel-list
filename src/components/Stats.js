export default function Stats({items}){
    if(!items.length)
    return(<footer className="stats">
  
     
      <em> plase start your list of items for packing 😎</em>
    </footer>
        
    )
  
    const numItem = items.length;
    const numPacked = items.filter((item)=>(item.packed)).length;
    const numPercent= Math.round((numPacked/numItem)*100);
    
    return (<footer className="stats">
  
     
      <em> {numPercent===100?"All set Ready to Go...":`💼 You have ${numItem} items on your list, and you already packed ${numPacked} (${numPercent}%)`}</em>
    </footer>);
  
  }