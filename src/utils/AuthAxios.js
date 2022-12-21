import axios from "axios";
const accessToken = JSON.parse(sessionStorage.getItem('token'));

const AuthAxios = {
    
authAxios: (BASE_URL) => axios.create({
        baseURL: BASE_URL,
        headers:{
            Authorization: `Bearer ${accessToken}`
        }
    })
}
export default AuthAxios;