import { useState } from "react";
import MenuAPI from "../../APIs/MenuAPI";

function CreateMenuItem(props){
    const [newMenuItem, setNewMenuItem] = useState(
        {  
            restaurant: props.restaurant,
            name: "",
            description: "",
            price: ""
        });
      //connect the name spaces to coming any values
      const changeHandler =(e) =>{
          const{name, value} = e.target;        
          setNewMenuItem((previous)=>{
              return {...previous, [name]: value}
          })        
      };
    
      //connect the submited vlaues by checking state to the API
      const submitHandler = e =>{
          e.preventDefault();      
          MenuAPI.addNewMenuItem(newMenuItem);          
      }
    return(
        <div className="form-container">
            <h3>Add new menu item</h3>
        <form onSubmit={submitHandler}>      
    
                 <div>
                   <label htmlFor="username">Name</label><br/>
                   <input type="text" name="name" onChange={changeHandler}/>
                 </div>
              
                <div>
                   <label htmlFor="password">Description</label><br/>
                   <input type="text" name="description" onChange={changeHandler}/>
                </div>
               
                <div>
                   <label htmlFor="userRole">Price</label><br/>
                   <input type="text" name="price" onChange={changeHandler}/>
                </div>
               <button type="submit">Add</button>
     
        </form>
        </div>
    )
    
}
export default CreateMenuItem;