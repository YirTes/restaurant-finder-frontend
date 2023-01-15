import "../components/HomePage.css";
import React, { useEffect, useState } from "react";
import RestaurantsList from '../components/Restaurnats/RestaurantsList';
import RestaurantAPI from  '../APIs/RestaurantApi';
import { useAuth } from "../utils/auth";
import NavBar from "../components/Navbar";
import RatingStarInput from "../components/Review/RatingStarInput";


function HomePage() {
  const auth = useAuth();
  const [restaurantItems, setRestaurants] = useState([]);
  const [rate, setRate] = useState(0);
 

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

const changeHandlerSearch =(event)=>{
  event.preventDefault()
  RestaurantAPI.getRestaurantByName(event.target.value)
  .then(response=>setRestaurants(response))      
} 
useEffect(()=>{
  console.log(rate)
  RestaurantAPI.getRestaurantByRating(rate)
   .then(response=>setRestaurants(response))

}, [rate]);
// const getRestaurantByRating = () =>{
//   RestaurantAPI.getRestaurantByName(rate)
//   .then(response=>setRestaurants(response))      
  
// }
 
  return (    
    <div className="layout-grid-area"> 
       <div className="layout-grid-area-header">
          <div className="blue-header-container"><p>Header area</p></div>
       </div>
       <div  className="layout-grid-area-nav"> 
       <NavBar/>       
           
       </div>

       <div>
          <h3 className="search-title-main">{restaurantItems?.length + " Restaurants"}</h3>
         
          <br/>
       <input className='search-input-main' onChange={changeHandlerSearch} placeholder="Search by name..." />   
       <h4 className="search-title-main" >Free delivery</h4><br/>
       <h4 className="search-title-main" >Mininum order amount</h4>
       <h4 className="search-title-main" >Restaurant ratings</h4>
       <div className="search-stars-main" ><RatingStarInput ratingInput={setRate}/></div>
       </div>

       <div className="layout-grid-area-content">        
           <div className="fixed-notification-container">                      
              <RestaurantsList restaurantItems = {restaurantItems}/>                                     
           </div>             
        </div>

       <div className="layout-grid-area-header">
        4</div>      
    </div>    
  );
}

export default HomePage;







