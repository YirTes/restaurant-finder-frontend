import axios from "axios";

const BASE_URL = "http://localhost:8080/menu";


const MenuAPI = {
    getMenu: (id) => axios.get(BASE_URL  + "/" + id)
            .then(response => response.data.menuItems)
};
export default MenuAPI;