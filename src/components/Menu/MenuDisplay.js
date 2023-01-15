import './MenuItemDisplay.css';
import { useState, useEffect } from 'react';
import InfoModal from './InfoModal';
import MenuAPI from '../../APIs/MenuAPI';


function MenuDisplay(props){     
   
   const[info, setinfo]=useState();
   var selectedItemslist; 
   var restaurantId = localStorage.getItem("restaurant");
   var basketkey = "basket" + restaurantId;
 
   const tryyyy=()=>{    
      var basketExists = localStorage.getItem(basketkey);
      if(basketExists !== null)  {
        selectedItemslist = JSON.parse(localStorage.getItem(basketkey));
        }else{
            selectedItemslist = [];   
    }};
   
    useEffect(()=>{
        tryyyy();
    }, []);
    
    // const handleDeleteMenuItem =(event) =>{
    //     event.preventDefault();
    //     MenuAPI.deleteMenuItem(event.target.value);

    // }
    const handleAddToBasket = () =>{      
        tryyyy();       
        selectedItemslist.push(props.menuItem);     
        var newList = selectedItemslist;
        localStorage.setItem(basketkey, JSON.stringify(newList));
        {props.setRefreshBasket(true)};      
      
    }
    const handleShowInfo=(event)=>{
        event.preventDefault();
        setinfo(event.target.value);
    }
    const handleResetInfo=(event)=>{
        event.preventDefault();
        setinfo();
    }
    
    return (
        
       <div key={props.menuItem.id}>       
          
           <button className="add-button" type='button'  onClick={handleAddToBasket}>+</button> 
           {/* <button className="add-button" type='button' value={props.menuItem.id} onClick={handleDeleteMenuItem}>Delete</button>  
           <button className="add-button" type='button'  onClick={handleAddToBasket}>Update</button>  */}
                     
           <img className='menu-pic' src={require('../../images/f1.webp')} />          
           <h3>{props.menuItem.name} <button className='information-button' value={props.menuItem.description}
           onMouseLeave={handleResetInfo} onMouseOver={handleShowInfo}>i</button></h3>             
           {info && <InfoModal menuItemInfo={info}/>}           
           <p>{props.menuItem.description}</p>
           <p>{props.menuItem.price} Euro</p>         
         
       </div>
       
    )
}
export default MenuDisplay;
