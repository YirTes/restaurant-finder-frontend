import '../Restaurnats/ViewRestaurant.css';
import MenuItemsList from '../Menu/MenuItemsList';
import { useState } from 'react';
import ConfirmMenuItem from '../Menu/ConfirmMenuItem';


function ViewRestaurant (props){   
  const[openPopup, setOpenPopup]= useState(false);
  const hadleNewItemPopup=(event)=>{
    event.preventDefault();
    setOpenPopup(true);

  }
  return(
       
    <div className="display-grid-area">
        {/* navigation     */}
       <div className="display-grid-area-nav">
          <div className="black-container">
            <p className="logo-text">FoodToGo</p>
          </div>
        </div>

       {/* restuarnat display */}
       <div className="backgroud-pic"> 
          <div className="name-container">
            <div className="restaurant-name">{props.restaurant.name}               
              <p>{props.restaurant.id}</p>
              <p>{props.restaurant.cuisine}</p>
              <p>{props.restaurant.minOrder} euros</p>
              <p>{props.restaurant.city}</p>                
            </div> 
          </div>
       </div>


      <div className='shopping-basket'><p >Basket</p></div>
      
      <MenuItemsList key={props.restaurant.id}  menuItems = {props.restaurant.menu} />     
      <button onClick={hadleNewItemPopup}>Add New Menu Item</button> 
      {openPopup && <ConfirmMenuItem restaurant={props.restaurant} closePopup={setOpenPopup}/>}
      
    </div>        
  )
}
export default ViewRestaurant;

