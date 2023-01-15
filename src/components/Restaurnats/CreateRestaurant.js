import RestaurantAPI from  '../../APIs/RestaurantApi'; 
import '../LoginAccount/LoginForm.css';
import { useState } from "react";
import './CreateRestaurant.css';
import '../reusableDesigns/PopupBackground.css'


function CreateRestaurant (props){

    const[unsuccessfulMessage, setUnsuccessfulMessageMessage]= useState("");
    const[successfulMessage, setSuccessfulMessage]= useState("");
    const [newRestaurant, setNewRestaurant] = useState({ 
                name: '',
                cuisine: '',
                minOrder: '',
                city: '',
                street: '',
                houseNr: ''
            }); 
   

    const handleClosePopup = (event) =>{
       event.preventDefault();
          {props.closePopup(false)}
    }
    //connect the name spaces to coming any values
    const changeHandler =(e) =>{       
        const{name, value} = e.target;         
        setNewRestaurant((previous)=>{
            return {...previous, [name]: value}
        })  
             
    }

        
    const submitHandler = e =>{
        e.preventDefault();       
        console.log(JSON.stringify(newRestaurant));
       
        RestaurantAPI.createRestaurant(newRestaurant)
        .then(response=> {
            setUnsuccessfulMessageMessage("");
            var id = response.restaurantId;
            setSuccessfulMessage("Restaurant with id " + id + " added");
            console.log(response);
        })
        .catch(error =>{ 
            console.log(error.response.data)
            setSuccessfulMessage("");
            setUnsuccessfulMessageMessage(error.response.data)

        });
        
    };

    return(
      
    <div className='popup-container'>           
        <div className='restaurant-form-container'>
       
        <button className='close-button' onClick={handleClosePopup}>X</button>
              
            <form onSubmit={submitHandler}> 
               
                  
                        <div className='create-form-container'>
                            <h3>Add new restaurant</h3>                
             
                     
                            <label htmlFor="name">Name</label><br/>
                            <input type="text" name="name" 
                            onChange={changeHandler}/>
                 
                            <label htmlFor="cuisine">Cuisine</label><br/>
                            <input type="text" name="cuisine" 
                            onChange={changeHandler}/>
                  
                            <label htmlFor="minOrder">Min order</label><br/>
                            <input type="text" name="minOrder" 
                            onChange={changeHandler}/>
                 
                            <label htmlFor="city">City</label><br/>
                            <input type="text" name="city" 
                            onChange={changeHandler}/>
                  
                            <label htmlFor="street">Street</label><br/>
                            <input type="text" name="street" 
                            onChange={changeHandler}/>                     
                 
                            <label htmlFor="houseNr">House Nr</label><br/>
                            <input type="text" name="houseNr" 
                            onChange={changeHandler}/>
                  
                           <button type="submit">Submit</button>
                                   
                    
               </div>
            </form>
        </div>     
    </div>
    )
}

export default CreateRestaurant;







