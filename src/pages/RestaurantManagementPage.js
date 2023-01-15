import RestaurantTable from "../components/Restaurnats/RestaurantTable";
import React, { useEffect, useState } from "react";
import RestaurantAPI from  '../APIs/RestaurantApi';
import NavBar from "../components/Navbar";

function RestaurantManagementPage(){
    const [restaurantItems, setRestaurants] = useState([]);
    const refreshRestaurantList = () => {   
   
        RestaurantAPI.getRestaurants()
            .then(restaurantsList => {
              setRestaurants(restaurantsList);
              console.log(restaurantItems);
            })
            .catch(error => console.log(error));
      };
      
      useEffect(() => {
        refreshRestaurantList();
      }, []); 
    return(
        <>
        <NavBar/>
        <RestaurantTable restaurantItems = {restaurantItems}/>
        </>
                
    )

}
export default RestaurantManagementPage;