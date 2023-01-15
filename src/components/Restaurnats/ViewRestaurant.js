import '../Restaurnats/ViewRestaurant.css';
import MenuItemsList from '../Menu/MenuItemsList';
import RestaurantRating from '../Review/RestaurantRating';
import NavBar from '../Navbar';
import AddReview from '../Review/AddReview';
import { useState } from 'react';


function ViewRestaurant (props){  
  const[openPopup, setOpenPopup]= useState(false);


// open pop up modal
const hadleNewItemPopup=(event)=>{
 event.preventDefault();
 setOpenPopup(true);

} 
  
  return(
       
    <div className="display-grid-area">
      {/* navigation     */}
      <div className="display-grid-area-nav">
        <NavBar/>          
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
          <RestaurantRating restaurantId={props.restaurant.id}/><br/><br/>
          {/* add review open pop up*/}
          <button className='new-review-btn' onClick={hadleNewItemPopup}>Add review</button>
        </div>        
      </div>
      
      <div className='shopping-basket'>
        <p>Basket</p>
      </div>

      {/* send restaurnat theou menu list just for now */}
      <MenuItemsList key={props.restaurant.id}  menuItems = {props.restaurant.menu} restaurant={props.restaurant}/>     
       {/* open review pop */}     
       {openPopup && <AddReview restaurantId={props.restaurant.id} closePopup={setOpenPopup}/>} 
    
    </div>        
  )
}
export default ViewRestaurant;

