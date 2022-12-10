// import React,{ Component } from "react";
import LoginApi from  '../APIs/LoginApi'; 
import React, {useState} from 'react';
import { useAuth } from './auth';
import { useNavigate } from 'react-router-dom';
import '../components/LoginForm.css';

function LoginForm (){
    // const [user, setUser]= useState('');
    const auth =useAuth();
    const navigate = useNavigate();

    const [user, setUserAccountDetails] = useState(
        {  
            username: '',
            password: ''   
        });
   
   //connect the name spaces to coming any values
    const changeHandler =(e) =>{
    const{name, value} = e.target;        
    setUserAccountDetails((previous)=>{
        return {...previous, [name]: value}
        })        
    };
  
   //connect the submited vlaues by checking state to the API
   const submitHandler = e =>{
      e.preventDefault()
      console.log(user)   
      LoginApi.login(user);      
      auth.login(user.username);
      navigate('/profile');
    }
  
   return(  
     <div className='back-container'>
       <div className='login-container'>
        <div className='header-container'>Login</div>
           <form onSubmit={submitHandler}>    
           <div>
                <label htmlFor="username">Username</label><br/>
                <input type="text" name="username" placeholder='Username' onChange={changeHandler}/>
            </div>  
            <div>
                <label htmlFor="password">Password</label><br/>
                <input type="password" name="password" placeholder='Password' onChange={changeHandler}/>
            </div>
              
            <button type="submit">Login</button>    
                  
           </form>   
           {console.log("login button pressed")}     
           <p className='forgot-password'>Forgot password</p>
       </div>
     
       </div>  
   
   )

}

export default LoginForm;

