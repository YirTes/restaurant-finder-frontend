import { useParams } from "react-router";
import RestaurantApi from '../../APIs/RestaurantApi';
import { useState, useEffect } from "react";
import NavBar from "../Navbar";
import ViewMenuListAdmin from "./ViewMenuListAdmin";
import ConfirmMenuItem from "../Menu/ConfirmMenuItem";

 
function ViewRestaurantAdmin(){
   const {id} = useParams(); 
   var restaurnatId = {id};
   
   const[openPopup, setOpenPopup]= useState(false);
   const [res, setRes] = useState({});  
  
  // open pop up modal
   const hadleNewItemPopup=(event)=>{
    event.preventDefault();
    setOpenPopup(true);

  }

   const [updatedData, setUpdatedData] = useState(
    {  id: 0,
       name: "",    
       cuisine: "",
       minOrder: "",
       city: "",
       street: "",
       houseNr: ""   
       
    });
    //connect the name spaces to coming any values
    const changeHandler =(e) =>{
        const{name, value} = e.target;        
        setUpdatedData((previous)=>{
            return {...previous, [name]: value}
        })        
    };
    const submitHandler = e =>{
        e.preventDefault();
       
        var data = {
            "id": updatedData.id,
            "name": updatedData.name, 
            "city": updatedData.city,
            "street": updatedData.street}       
        RestaurantApi.updateRestaurnat(data); 
        // window.location.reload();          
       
    }

    const refreshRestaurant = () => {   
        RestaurantApi.getRestaurantById(restaurnatId.id)                
        .then(response => {
            setRes(response); 
            setUpdatedData(
            {   id: response.id,
                name: response.name,    
                cuisine: response.cuisine,
                minOrder: response.minOrder,
                city: response.city,
                street: response.street,
                houseNr: response.houseNr
            }
            ) 
        })
        .catch(error => console.log(error));           
      };
      
      useEffect(() => {
        refreshRestaurant();
      }, []); 

      

    return(
        <>
        <NavBar/> 
        <form onSubmit={submitHandler}>      
            
          <label>Name:</label><br/>
          <input type="text" value={updatedData.name} name="name" onChange={changeHandler}/><br/>

          <label>Cuisine:</label><br/>
          <input type="text" value={updatedData.cuisine} name="cuisine" onChange={changeHandler}/><br/>

          <label>Min order:</label><br/>
          <input type="text" value={updatedData.minOrder} name="minOrder" onChange={changeHandler}/><br/>

          <label>City:</label><br/>
          <input type="text" value={updatedData.city} name="city" onChange={changeHandler}/><br/>

          <label>Street:</label><br/>
          <input type="text" value={updatedData.street} name="street" onChange={changeHandler} /><br/>

          <label>House number:</label><br/>
          <input type="text" value={updatedData.houseNr} name="houseNr" onChange={changeHandler}/><br/>
          
          <button type="submit">Save</button>
        </form>
     
        <div>
        <button onClick={hadleNewItemPopup}>Add New Menu Item</button> 

        {/* add new menu item to restaurant's menu */}
        {openPopup && <ConfirmMenuItem restaurant={res} closePopup={setOpenPopup}/>}
          <ViewMenuListAdmin key={res.id} restaurant={res}/>
        </div>       



        
      
    </>

    )
}
export default ViewRestaurantAdmin;