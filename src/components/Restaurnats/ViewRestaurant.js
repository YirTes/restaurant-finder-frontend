// import "../components/ViewRestaurant.css";
// import "../components/HomePage.css";
import '../../components/HomePage.css';
import MenuAPI from "../../APIs/MenuAPI";

import '../Restaurnats/ViewRestaurant.css';
import { useState, useEffect } from "react";
function ViewRestaurant (props){
  const [menu, setMenu] = useState([]);
  const refreshMenuList = () => {  
    if(r) {
      MenuAPI.getMenu(r)
    .then(menuList =>{
      setMenu(menuList)
      console.log(menu);
    })
    .catch(error => console.log(error));  
    }
      
  };
  useEffect(() => {  
    refreshMenuList();
  }, []);
  if(typeof(localStorage.getItem("restaurant"))=='undefined'){
    alert('nothing selected');
 }else{
  
   var r = localStorage.getItem("restaurant");}

    return(
        <div className="display-grid-area">
          <div className="display-grid-area-nav">
          <div className="black-container">
          <p className="logo-text">FoodToGo</p>
            </div>
          </div>
          <div className="backgroud-pic"> <div className="name-container"><div className="restaurant-name">{props.restaurant.name}</div></div></div>
          <div>Checkout</div>
          <div className="fixed-notification-container">
             <div className="flex-notification-container">
           
              
              {menu.map(item=>(
                 
              <div key={item.id}>
              <button className="add-button">+</button>
              <img className='menu-pic' src={require('../../images/no-image.png')} />
                
                 <h1>{item.name}</h1>
                 <p>{item.price} Euro</p>
                 
                 </div>
                ))}          
              
            
           
             </div>
          

          </div>
          <div>5</div>
        
          
        {/* <p>{props.restaurant.id}</p>
        <p>{props.restaurant.name}</p> */}
        </div>        
    )
}
export default ViewRestaurant;

