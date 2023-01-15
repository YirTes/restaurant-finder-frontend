import '../Restaurnats/RestaurantTable.css';
import { useEffect, useState } from 'react';
import {useNavigate} from "react-router-dom";
import RestaurantApi from '../../APIs/RestaurantApi';
import CreateRestaurant from './CreateRestaurant';

function RestaurantTable(props){
const navigate = useNavigate();
  
    const [restaurants, setRestaurants] = useState([]);    

    const [goToCreateRestaurant, setGotoState] = useState(false);
   
    useEffect(()=>{     
      setRestaurants(props?.restaurantItems);    
  }, [props.restaurantItems]);

    const handleGoToCreateRestaurnat=()=>{       
            setGotoState(true);          
    }
    const handleDeleteRestaurant =(event) =>{
      event.preventDefault();
      RestaurantApi.deleteRestaurant(event.target.value);
    }
    const handleOpenRestaurant =(event) =>{
      event.preventDefault();         
      navigate('/res/' + event.target.value);
    }    
    const changeHandlerSearch =(event)=>{
      event.preventDefault()
      RestaurantApi.getRestaurantByName(event.target.value)
      .then(response=>setRestaurants(response))      
    }  
      
    return(
      <>
        <div className='table-conatiner'><label className='table-title'>Restaurants overview
         </label><br /><br />
         <input className='search-input' onChange={changeHandlerSearch} placeholder="Search by name..." />
         <button className='add-restaurant-btn' type='submit' onClick={handleGoToCreateRestaurnat}>
                Add</button>        
        <table>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>City</th> 
          <th>Minimum Order</th>
          <th>Menu</th> 
          <th>Rating</th>                     
          <th>Created Date</th>  
          {/* Action */}
          <th></th>           
        </tr>            
      
          {restaurants?.length > 0                  
              ? restaurants.map((restaurant) => {
              return (
                
                 <tr key={restaurant.id}>               
                  <td>{restaurant.id}</td>                 
                  <td>{restaurant.name}</td>
                  <td>{restaurant.city}</td>
                  <td>{restaurant.minOrder}</td>
                  <td>{restaurant.menu.length + " items"}</td>
                  <td>4.5</td>
                  <td>time</td>  
                  <td>
                    <button className='open-button' type='submit' value={restaurant.id} onClick={handleOpenRestaurant}>
                        Open</button>
                    <button className='update-button'  type='submit'>
                        Update</button>
                    <button className='open-delete'  type='submit' value={restaurant.id} onClick={handleDeleteRestaurant}>
                        Delete</button>
                  </td>                                  
                </tr>                
              )
            })
            : ""
          }           
      </table>
    
      </div>
        {goToCreateRestaurant && <CreateRestaurant closePopup={setGotoState}/>}
      </>
    )
}
export default RestaurantTable;