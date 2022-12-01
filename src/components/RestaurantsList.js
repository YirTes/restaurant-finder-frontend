import React from "react"
import RestaurantItem from './RestaurantItem';

function RestaurantsList(props) {

  return (          
      <div className="flex-notification-container">
      {props.restaurantItems.map(restaurantItem => (
        
        <RestaurantItem  key={restaurantItem.id} restaurantItem={restaurantItem} />
      ))}
      </div>
      
    
  )
}

export default RestaurantsList;