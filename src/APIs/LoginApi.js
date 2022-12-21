import axios from "axios";
import { useState, useEffect } from "react";
   
const login  = async(user)=>{
    const BASE_URL = "http://localhost:8080/login";

    const response =(await axios.post(BASE_URL,user)).data;  
    const accessToken =  response['accessToken'];     
    return show(accessToken);   
    };
    const show = (data)=>{  
        
     console.log(data);
     return data;
   }   

const LogInService ={
    login,
    }
export default LogInService;

