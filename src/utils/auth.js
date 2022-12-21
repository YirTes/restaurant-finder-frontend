import { useState, createContext, useContext } from "react";
import jwt_decode from 'jwt-decode';
import { Navigate } from "react-router-dom";
const AuthContext = createContext(null);


export const AuthProvider=({children})=>{
    
    const [user, setUser] = useState(null);
    const [roles, setUserRoles] = useState();
    
    const login =(accessToken)=>{
        console.log("am in auth login");        
       // var decodedUser = jwt_decode(JSON.stringify(localStorage.getItem('token')));
        //user as token
        var decodedUser = jwt_decode(JSON.stringify(accessToken));
       
        setUser(decodedUser);       
        setUserRoles(decodedUser.roles);              
                                    
    }

    const logout =()=>{
        setUser(null);
        // localStorage.removeItem('token');
        console.log("token removed on logout");  
        <Navigate to="/login"/>     
    }    
    
return <AuthContext.Provider value={{user, roles, login, logout}}>{children}</AuthContext.Provider>
}
export const useAuth =()=>{
    return useContext(AuthContext);
}



    