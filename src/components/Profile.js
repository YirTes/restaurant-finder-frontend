import { useNavigate } from "react-router-dom";
import { useAuth } from "../utils/auth";
import './Profile.css';
import ReviewAPI from "../APIs/ReviewApi";
import { useState } from "react";

export const Profile=()=>{
    
    const auth = useAuth();
    const naviagte = useNavigate();
    const[myReviews, setMyReviews]= useState([]);
    
    const handleGetMyreviews =()=>{     
      ReviewAPI.getMyReviews(auth?.user?.accountId)
      .then(response=>setMyReviews(response));
     

    }

    return (
      <div className="profile-grid-area">
       <div>
         <div className="profile-pic-container">
        
          <img className='my-profile-pic' src={require('../images/noprofile.png')} />
          <p>{auth.user.sub}</p>  
          </div>        
       </div>
         <div className="profile-main-display">
         <div className="fixed-profile-container">
            
            <div className="flex-profile-container">
               {myReviews?.length > 0 
               ? myReviews.map((item)=>{
                  return(
                     <div key={item.id}>
                        <h4>{item.review}</h4>  
                        <h2>{item.rating}</h2>  
                     </div>
                  )
                 
               })
            : ""
            }              
            </div>
         </div> 
         
         </div>
         <div>
            <div className="profile-option-container">          
            <button className="profile-btns" onClick={handleGetMyreviews}>My reviews</button>
            </div>  
            </div>       
       </div>
    )
}
 