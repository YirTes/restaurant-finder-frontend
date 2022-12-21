import { Navigate} from 'react-router-dom';
import React, { useState } from 'react';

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
            <p>{props.restaurantItem.id}</p>
            <h4>{props.restaurantItem.name}</h4>            
            <p>{props.restaurantItem.city}</p>
            <button onClick={handleId}>
                Open</button> 
            
        </div>        
    )
}

export default RestaurantItem;