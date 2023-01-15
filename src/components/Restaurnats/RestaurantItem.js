import { Link, Navigate} from 'react-router-dom';
import React, { useState } from 'react';
import '../../components/HomePage.css';
import RestaurantRating from '../Review/RestaurantRating';

function RestaurantItem(props) {
  const [goToCreateRestaurant, setGotoState] = useState(false);  
   
   var id;      
   const handleId=(e)=> {
   id = props.restaurantItem.id;
   //navigation to view restaurnat passing id
   setGotoState(true);   
   localStorage.setItem("restaurant", JSON.stringify(id));   
}

if(goToCreateRestaurant){
    //for now use local storage    
    return <Navigate  to="/viewRestaurant"/>   
  }  
    return (      
      <div>  
        <button className="main-open-btn" onClick={handleId}>
                Open</button>    
            <img className='restaurant-pic' src={require('../../images/food2.webp')} />        
            <h4>{props.restaurantItem.name}</h4>          
            <p>{props.restaurantItem.cuisine}</p>  
            <p>Min order: {props.restaurantItem.minOrder} euros</p>         
            <p>{props.restaurantItem.city}</p>
            <RestaurantRating restaurantId={props.restaurantItem.id}/> 
          
      </div>        
    )
}

export default RestaurantItem;