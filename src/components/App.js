import { useState } from "react";
import  Logo  from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: false },
  { id: 3, description: "charger", quantity:  2, packed: false },
];
export default function App(){
  const [items,setItems] =  useState(initialItems);
  
  function handleAddItems(item){
    setItems((items)=>[...items,item]);
  }

  function handleDelateItem(id){
    setItems((items)=>items.filter((item)=>item.id !== id));
  }
  function handleDelateAllItem(){

    const confirmed = window.confirm(
      'Are you sure to  delate all the list items '
    )
    if(confirmed)
    setItems([]);
    // setItems((items)=>items.filter((item)=>item.id === id));
  }

  function handleTogleItem(id){
    setItems((items)=>items.map((item)=>item.id===id?{...item,packed:!item.packed}:item))
  }
  return <>
    <Logo/>
    <Form onAddItem={handleAddItems}/>
    <PackingList items={items} onDelateItem={handleDelateItem} onTogleItem={handleTogleItem} onDelateAllItem={handleDelateAllItem} />
    <Stats items={items}/>
  </>
}












