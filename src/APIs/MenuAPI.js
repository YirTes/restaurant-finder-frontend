import AuthAxios from "../utils/AuthAxios";

const BASE_URL = "http://localhost:8080/menu";


const MenuAPI = {

       //get menu item by id admin only
       getMenu: (id) => AuthAxios.authAxios(BASE_URL).get("/" + id) 
           .then(response => response.data.menuItems),
       //add menu item admin only
       addNewMenuItem: (menuItem) => AuthAxios.authAxios(BASE_URL).post("/", menuItem) 
           .then(response => response.data),
       //delete menu item admin only
       deleteMenuItem: (id) => AuthAxios.authAxios(BASE_URL).delete("/" + id) 
           .then(response => response.data)
 
            
};
export default MenuAPI;