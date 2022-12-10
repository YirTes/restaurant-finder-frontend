
import { useNavigate } from "react-router-dom";
import { useAuth } from "./auth";
export  const Profile=()=>{
    const auth = useAuth();
    const naviagte = useNavigate();
    const handleLogout=()=>{
        auth.logout()
        naviagte("/")
    }
    return <div>
       <h1>Profile Page</h1> <br/>
       <p>{auth.user}</p>
       <button onClick={handleLogout}>Logout</button>
       
    </div>
}