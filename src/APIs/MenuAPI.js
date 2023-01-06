import axios from "axios";

const BASE_URL = "http://localhost:8080/menu";


const MenuAPI = {
    getMenu: (id) => axios.get(BASE_URL  + "/" + id)
            .then(response => response.data.menuItems),
    addNewMenuItem: (menuItem) => axios.post(BASE_URL, menuItem)
            .then(response => response.data),
    deleteMenuItem: (id) => axios.delete(BASE_URL  + "/" + id) 
            .then(response => response.data)
};
export default MenuAPI;