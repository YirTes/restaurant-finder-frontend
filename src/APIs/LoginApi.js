import axios from "axios";

//Api url
const BASE_URL = "http://localhost:8080/login";

//create Api const
const LoginApi = { 
  
    login: thisAccount=> axios.post(BASE_URL, thisAccount)
    //confirmation the bcrypted password (password) temporarly
        // .then(response => response.data)
        .then(response => {
            console.log("api before storing");
            //store token in the local storage
            // if(localStorage.getItem("token")){localStorage.removeItem("token")}
            localStorage.setItem("token", response.data.accessToken);
            console.log("am in loginAPI sending tokn to storage");
        }
    )
};
//return Api const
export default LoginApi;