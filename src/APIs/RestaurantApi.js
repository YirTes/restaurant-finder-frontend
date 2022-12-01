import axios from "axios";

const BASE_URL = "http://localhost:8080/restaurants";

const RestaurantAPI = {
    getRestaurants: () => axios.get(BASE_URL)
            .then(response => response.data.restaurants),
    createRestaurant: newRestaurant=> axios.post(BASE_URL, newRestaurant)
        .then(response => response.data.id)
};
export default RestaurantAPI;
// ,

//     deleteRestaurant: thisRestaurant => axios.delete(BASE_URL, thisRestaurant)
//     .then(response => response.data.confirmDeletion)