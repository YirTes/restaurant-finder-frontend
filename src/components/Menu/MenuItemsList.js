import '../../components/HomePage.css';
import MenuDisplay from "./MenuDisplay";
import ShoppingBasket from "../Order/Shoppingbasket";
import { useState, useEffect } from "react";

function MenuItemsList(props) {
  const [isUpdated, setIsUpdated]=useState(false); 
  const [currentState, setCurrentState]=useState(true);
  const[r, setR] = useState({});

  useEffect(()=>{
    setR(props.restaurant);
  }, []);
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
        {/* <h1>hereee{JSON.stringify(r)}</h1> */}
           {props.menuItems?.map(menuItem => (                     
           <MenuDisplay  key={menuItem.id} menuItem={menuItem} setRefreshBasket={setIsUpdated} />               
           ))}           
           </div>
      </div>

      <div className='display-grid-area-basket'>   
      {/* set restaurnat trial only    */}
        <ShoppingBasket st={isUpdated} setRefreshBasket={setCurrentState} reataurant={r}/>             
      </div>      
    </>
    
  )
}

export default MenuItemsList;