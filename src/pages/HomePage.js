import "../components/HomePage.css";
import React, { useEffect, useState } from "react";
import RestaurantsList from '../components/RestaurantsList';
import RestaurantAPI from  '../APIs/RestaurantApi';
import {Navigate, Link} from "react-router-dom";

function HomePage() {
const [restaurantItems, setRestaurants] = useState([]);
const refreshRestaurantList = () => {   
   
  RestaurantAPI.getRestaurants()
      .then(restaurantsList => {
        setRestaurants(restaurantsList);
      })
      .catch(error => console.log(error));
};

useEffect(() => {
  refreshRestaurantList();
}, []); 

const [goToCreateRestaurant, setGotoState] = React.useState(false);
const [goTologin, setGoTologinState] = React.useState(false);
if(goToCreateRestaurant){
  return <Navigate to="/createRestaurant"/>
}     

if(goTologin){
  return <Navigate to="/login"/>
}    

 
  return (    
    <div className="layout-grid-area"> 
      
       <div  className="layout-grid-area-nav">        
           <div className="black-container">
           <p className="logo-text">FoodToGo</p>
           <button onClick={() => {
           setGoTologinState(true);
          }}>Log in</button>
           </div>
       </div>

       <div>Search Options
        
       </div>

       <div className="layout-grid-area-content">  
       <button onClick={() => {
           setGotoState(true);
          }}>
               Add New Restaurnat
        </button>         
           <div className="fixed-notification-container">              
              <RestaurantsList restaurantItems = {restaurantItems}/>                           
           </div>             
        </div>

       <div className="layout-grid-area-nav">4</div>      
    </div>    
  );
}

export default HomePage;