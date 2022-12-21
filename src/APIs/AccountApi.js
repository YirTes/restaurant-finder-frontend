import axios from "axios";

//Api url
const BASE_URL = "http://localhost:8080/accounts";
{console.log("create account innnnnn")}
//create Api const
const AccountAPI = {
   
    createAccount: newAccount=> axios.post(BASE_URL, newAccount)
    //confirmation the bcrypted password (password) temporarly
    .then(response => response.data.confirmation)
};
//return Api const
export default AccountAPI;