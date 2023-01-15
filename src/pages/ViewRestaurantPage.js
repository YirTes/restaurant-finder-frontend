import RestaurantAPI from "../APIs/RestaurantApi";
import { useState, useEffect } from "react";
import ViewRestaurant from "../components/Restaurnats/ViewRestaurant";



function ViewRestaurantPage(){
    const [restaurant, setRestaurant] = useState({});
    // const [menu, setmenu] = useState([]);
    
    
    const refresh =() =>{
        RestaurantAPI.getRestaurantById(r)
        .then(restaurants=>
          setRestaurant(restaurants)    
        
          )        
       .catch(error => console.log(error));
    }
    
      useEffect(() => {
        refresh();       
      }, []);     

      if(typeof(localStorage.getItem("restaurant"))=='undefined'){
         alert('nothing selected');
      }else{
       
        var r = localStorage.getItem("restaurant");
       }
        return(          
            <>
            <ViewRestaurant key={restaurant.id} restaurant={restaurant}/>               
            </>    
        )
    
   
}
export default ViewRestaurantPage;