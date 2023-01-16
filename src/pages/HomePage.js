import "../components/HomePage.css";
import React, { useEffect, useState } from "react";
import RestaurantsList from '../components/Restaurnats/RestaurantsList';
import RestaurantAPI from  '../APIs/RestaurantApi';
import { useAuth } from "../utils/auth";
import NavBar from "../components/Navbar";
import RatingStarInput from "../components/Review/RatingStarInput";
import '../components/reusableDesigns/ToggleSwitch.css';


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
const changeHandlerSearch =(event)=>{
  event.preventDefault()
  RestaurantAPI.getRestaurantByName(event.target.value)
  .then(response=>setRestaurants(response))      
} 

useEffect(() => {
  refreshRestaurantList();
}, []); 

useEffect(()=>{
  console.log(rate)
  RestaurantAPI.getRestaurantByRating(rate)
   .then(response=>setRestaurants(response))
}, [rate]);

 
  return (    
    <div className="layout-grid-area"> 
       <div className="layout-grid-area-header">
          <div className="blue-header-container"><p>Header area</p></div>
       </div>
       <div  className="layout-grid-area-nav"> 
       <NavBar/>       
           
       </div>

       {/* options */}
       <div>
          <h3 className="search-title-main">{restaurantItems?.length + " Restaurants"}</h3>
         
          <br/>
       <input className='search-input-main' onChange={changeHandlerSearch} placeholder="Search by name..." />   
       <div className="option-container">
       
          <h4 className="option-text">Mininum order amount</h4>
        
          <label class="switch">
                <input type="checkbox" checked/>
                 <span class="slider round"></span>
          </label>
        </div><br/>
         
      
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







