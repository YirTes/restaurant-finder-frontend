import LogInService from '../../APIs/LoginApi'; 
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
// import '../components/LoginForm.css';
import { useAuth } from '../../utils/auth';
import '../LoginAccount/LoginForm.css';

function LoginForm (){  
   
    const auth =useAuth();    
    const navigate = useNavigate();  
    
    

    //fils in login form (cerdentials)
    //init form with empty username and password
    const [user, setUserAccountDetails] = useState(
        {  
            username: '',
            password: ''   
    });

   
   //connect the name spaces to coming any values
   //while chnged with typing 
    const changeHandler =(e) =>{
    const{name, value} = e.target; 
    setUserAccountDetails((previous)=>{
        return {...previous, [name]: value}        
        })   
        console.log('in loginform');   
    };   
   
   //connect the submited vlaues by checking state to the API
   //use send the request connect to LoinApi class
   //do the auth using auth class
   const submitHandler = e =>{
      e.preventDefault();

         LogInService.login(user)
         .then( res =>{
            console.log(res)
            auth.login(res)
            // localStorage.setItem('token', JSON.stringify(res));
            sessionStorage.setItem('token', JSON.stringify(res));
            // navigate('/profile');
            navigate('/chat');
        })       
      
    };
   
   return(  
    
     <div className='back-container'>
       <div className='login-container'>
        <div className='header-container'>Login </div>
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
           <p className='forgot-password'>Forgot password</p>
       </div>
     
       </div>  
   
   )

}

export default LoginForm;

