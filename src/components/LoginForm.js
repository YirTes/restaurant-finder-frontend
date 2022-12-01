import React from "react"
// import CreateRestaurant from '../components/CreateRestaurant';

function LoginForm() {
    return(
       <div>
        <form>
           <div>
            <label>username</label><br/>
              <input type="text" name="id" 
           />
           </div>
           <div>
           <label>password</label><br/>
              <input type="text" name="name" />
           </div>     
           <button type="submit">Login</button>      
       </form>
       </div>
    )
}
export default LoginForm;

