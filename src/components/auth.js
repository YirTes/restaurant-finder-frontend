import { useState, createContext, useContext, useEffect} from "react";
import jwt_decode from 'jwt-decode';


const AuthContext = createContext(null);

export const AuthProvider=({children})=>{
    const [user, setUser] = useState(null);
    const [roles, setUserRoles] = useState();

    const login =(user)=>{
        var decodedUser = "test user";
        console.log("auth before decoding");
        if(localStorage.getItem('token') != null){
            decodedUser = jwt_decode(JSON.stringify(localStorage.getItem('token')));
        }
        
        console.log("I have decoded token auth login");
        setUser(user);        
        console.log(decodedUser);
        setUserRoles(decodedUser.roles);
        console.log(decodedUser.roles);  
        console.log("am in auth login");      
                          
    }
    const logout =()=>{
        setUser(null);
        localStorage.removeItem('token');
        console.log("token removed on logout");
        
    }
    // useEffect(()=>{
    //     const login =(user)=>{
       
    //         var decodedUser = jwt_decode(JSON.stringify(localStorage.getItem('token')));
            
    //         setUser(user);        
    //         console.log(decodedUser);
    //         setUserRoles(decodedUser.roles);
    //         console.log(decodedUser.roles);        
                              
    //     }
    //     const logout =()=>{
    //         setUser(null);
    //         localStorage.removeItem('token');
            
    //     }
    //     return ()=>{
    //         login; 
    //     }
    // },[user, roles])
    
    
    
return <AuthContext.Provider value={{user, roles, login, logout}}>{children}</AuthContext.Provider>
}
export const useAuth =()=>{
    return useContext(AuthContext);
}