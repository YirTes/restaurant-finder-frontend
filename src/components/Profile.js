import { useNavigate } from "react-router-dom";
import { useAuth } from "../utils/auth";

export const Profile=()=>{
    
    const auth = useAuth();
    const naviagte = useNavigate();
    

    return (
       <div>
          <h1>Profile Page</h1> <br/>
          <p>{auth.user.sub}</p>           
       </div>
    )
}