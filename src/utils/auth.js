import { useState, createContext, useContext} from "react";
import jwt_decode from 'jwt-decode';
import { Navigate } from "react-router-dom";


const AuthContext = createContext(null);

export const AuthProvider=({children})=>{
  
 
  const [user, setUser] = useState(null);  
   
    
    if(user === null && localStorage.getItem('token') !== undefined && localStorage.getItem('token') !== null){
          let currentTime = new Date().getTime();     
          var decodedUser1 = jwt_decode(JSON.stringify(localStorage.getItem('token')));
          var tokenExpDate = new Date(Number(JSON.stringify(decodedUser1.exp) + "000"));
          
          if(currentTime < tokenExpDate){                      
            setUser(decodedUser1);           
          }
          else {
            localStorage.removeItem('token');            
          }       
    }
    
    
    const login =(accessToken)=>{             
        //user as token
        var decodedUser = jwt_decode(JSON.stringify(accessToken));             
        setUser(decodedUser);                                      
    }
    

    const logout =()=>{
        setUser(null);
        localStorage.removeItem('token');        
        <Navigate to="/login"/>     
    }    
   
return <AuthContext.Provider value={{user, login, logout}}>{children}</AuthContext.Provider>
}
export const useAuth =()=>{
    return useContext(AuthContext);
}



    







    