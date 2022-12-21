import { Navigate, useLocation, Outlet } from "react-router-dom";
import { useAuth } from "./auth";


const RequireAuth =({allowedRoles}) =>{
    const location = useLocation();
    const auth = useAuth();
    return ( 
   
    auth?.roles === allowedRoles  
         ?<Outlet/> 
         :auth?.user
         ?<Navigate to="/unauthorized"  state={{from: location}} replace/>
         :<Navigate to="/login" state={{path: location.pathname}} replace/>
     );
}
export default RequireAuth;




 
