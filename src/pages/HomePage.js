import "../components/HomePage.css";
import React, { useEffect, useState } from "react";
import RestaurantsList from '../components/Restaurnats/RestaurantsList';
import RestaurantAPI from  '../APIs/RestaurantApi';
import {Navigate} from "react-router-dom";
// import Navbar from "../components/Navbar";
import { useAuth } from "../utils/auth";

function HomePage() {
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
const auth = useAuth();
const [goToCreateRestaurant, setGotoState] = React.useState(false);
const [goTologin, setGoTologinState] = React.useState(false);
//create goto function
const [goToCreateAccount, setGoToCretaeAccountState] = React.useState(false);
const [goToProfile, setGoToProfileState] = React.useState(false);
if(goToCreateRestaurant){
  return <Navigate to="/createRestaurant"/>
}     

if(goTologin ){
  if(!auth.user){
    return <Navigate to="/login"/>
  }
  
}  
// 
if(goToCreateAccount){
  return <Navigate to="/createAccount"/>
} 
if(goToProfile){
  return <Navigate to="/profile"/>
}    

 
  return (    
    <div className="layout-grid-area"> 
       <div className="layout-grid-area-header">
          <div className="blue-header-container"><p>Header area</p></div>
       </div>
       <div  className="layout-grid-area-nav">        
           <div className="black-container">
           <p className="logo-text">FoodToGo</p>
           <button className="nav-button" onClick={() => {
                   setGoTologinState(true);
                   }}>Log in</button>

          {/* create button and link it to the go to function */}
          <button className="nav-button" onClick={() => {
                  setGoToCretaeAccountState(true);
                  }}>Create Account</button>
          <button className="nav-button2" onClick={() => {
                   setGoToProfileState(true);
                  }}>Profile</button>
                 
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

       <div className="layout-grid-area-header">
        4</div>      
    </div>    
  );
}

export default HomePage;