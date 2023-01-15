import StarRatings from 'react-star-ratings';
import { useState } from "react";
import '../Review/RestaurantRating.css';

function RatingStarInput(props){

    const [rating, setRating] = useState(0);    
    
   
    return(
        <div className='rating-container'>
           <StarRatings
              rating={rating}
              starRatedColor="rgb(239, 129, 33)"
              starHoverColor="rgb(239, 129, 33)"          
              starDimension="24px"
              starSpacing="0px"
              changeRating={rate => 
                {setRating(rate);
                {props.ratingInput(rate)}}
              }
              numberOfStars={5}
              isAggregateRating={true}          
           />
        </div>
    );
}
export default RatingStarInput;



