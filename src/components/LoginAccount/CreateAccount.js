import React, {useState} from 'react';
import AccountAPI from  '../../APIs/AccountApi'; 

function CreateAccount(){
    const [newRestaurant, setRestaurantDetails] = useState(
      {  
         username: "",
         password: "",
         userRole: ""
      });
    //connect the name spaces to coming any values
    const changeHandler =(e) =>{
        const{name, value} = e.target;        
        setRestaurantDetails((previous)=>{
            return {...previous, [name]: value}
        })        
    };
  
    //connect the submited vlaues by checking state to the API
    const submitHandler = e =>{
        e.preventDefault()
        console.log(newRestaurant)
        AccountAPI.createAccount(newRestaurant);
        
    }
    return(
        <div className='back-container'>
        <div className='login-container'>
         <div className='header-container'>Register</div>
        <form onSubmit={submitHandler}>       
    
            <div>
                <label htmlFor="username">Username</label><br/>
                <input type="text" name="username" onChange={changeHandler}/>

            </div>
            <div>
                <label htmlFor="password">Password</label><br/>
                <input type="text" name="password" onChange={changeHandler}/>
            </div>
            <div>
                <label htmlFor="userRole">Role</label><br/>
                <input type="text" name="userRole" onChange={changeHandler}/>
            </div>
            <button type="submit">Create Account</button>
            <p></p>
        </form>
    </div>
    </div>

    )

}
export default CreateAccount;

