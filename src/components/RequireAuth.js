import { Navigate, useLocation, Outlet } from "react-router-dom";
import { useAuth } from "./auth"

const RequireAuth =({allowedRoles}) =>{
    const location = useLocation();
    const auth = useAuth();
    return (
    // auth?.roles?.find(role => allowedRoles?.includes(role))     
    //     ?<Outlet/> 
    //     :auth?.user
    //     ?<Navigate to="/unauthorized"  state={{from: location}} replace/>
    //     :<Navigate to="/login" state={{path: location.pathname}}/>
   
    auth?.roles === allowedRoles  
        ?<Outlet/> 
        :auth?.user
        ?<Navigate to="/unauthorized"  state={{from: location}} replace/>
        :<Navigate to="/login" state={{path: location.pathname}}/>
    );
}
export default RequireAuth;

// import { Navigate, useLocation } from "react-router-dom";
// import { useAuth } from "./auth"

// export const RequireAuth =({ children }) =>{
//     const location = useLocation();
//     const auth = useAuth();
//     if(!auth.user){        
//         return <Navigate to="/login" state={{path: location.pathname}}/>
//     }
//     return children
// }