import axios from "axios";
import AuthAxios from "../utils/AuthAxios";

const BASE_URL = "http://localhost:8080/reviews";


const ReviewAPI = {
    
    
    createReview: (newReview) => axios.post(BASE_URL, newReview) 
        .then(response => response.data.restaurants),
    getAverageRating: (id) => axios.get(BASE_URL + "/rating?id=" + id)
        .then(response => response.data.averageRating),   
    getMyReviews: (id) => AuthAxios.authAxios(BASE_URL).get("my-reviews/"+ id)
        .then(response => response.data.userReviews), 
       
};
export default ReviewAPI;