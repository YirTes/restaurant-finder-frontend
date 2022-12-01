import React from 'react'

function RestaurantItem(props) {

    return (       
        <div>           
            <p>{props.restaurantItem.id}</p>
            <h4>{props.restaurantItem.name}</h4>            
            <p>{props.restaurantItem.city}</p>
            <button>Open</button> 
        </div>        
    )
}

export default RestaurantItem;