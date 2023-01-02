import '../../components/HomePage.css';
import MenuDisplay from "./MenuDisplay";
import ShoppingBasket from "../Order/Shoppingbasket";
import { useState, useEffect } from "react";

function MenuItemsList(props) {
  const [isUpdated, setIsUpdated]=useState(false); 
  const [currentState, setCurrentState]=useState(true);

  useEffect(()=>{
    if(!currentState){
      setIsUpdated(false);
      setCurrentState(true);
    }    
  }, [currentState]);
  
  return (        
  
    <>     
      <div className="fixed-menu-container">
        <div className="flex-menu-container">   
         
           {props.menuItems?.map(menuItem => (                     
           <MenuDisplay  key={menuItem.id} menuItem={menuItem} setRefreshBasket={setIsUpdated} />               
           ))}           
           </div>
      </div>

      <div>      
        <ShoppingBasket st={isUpdated} setRefreshBasket={setCurrentState}/>             
      </div>      
    </>
    
  )
}

export default MenuItemsList;