import '../Restaurnats/ViewRestaurant.css';
import MenuItemsList from '../Menu/MenuItemsList';
import { useState } from 'react';
import ConfirmMenuItem from '../Menu/ConfirmMenuItem';
import RestaurantRating from '../Review/RestaurantRating';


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
            <div className="restaurant-name">
            {props.restaurant.name}
               
            </div> 
          </div>
       </div>

       <div className='display-grid-area-info'>  
       <div className='info-rating-display'>       
                 <RestaurantRating/></div>        
       </div>

      
      <div className='shopping-basket'><p >Basket</p></div>
      {/* <div className='display-grid-area-basket'>here</div> */}
      {/* send restaurnat theou menu list just for now */}
      <MenuItemsList key={props.restaurant.id}  menuItems = {props.restaurant.menu} restaurant={props.restaurant}/>
      <button onClick={hadleNewItemPopup}>Add New Menu Item</button> 
      {openPopup && <ConfirmMenuItem restaurant={props.restaurant} closePopup={setOpenPopup}/>}
      
    </div>        
  )
}
export default ViewRestaurant;

