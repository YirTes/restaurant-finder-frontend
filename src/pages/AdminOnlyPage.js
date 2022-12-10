import React from "react"
import jwt_decode from "jwt-decode";


function AdminOnlyPage() {
   
    var decoded = jwt_decode(localStorage.getItem("token"));      
    console.log(decoded );
    return(
        <div>
            <p>Only logged in users with ADMIN ROLE will access this page</p> <br/>           
            
        </div>  
           
    )
}
export default AdminOnlyPage;