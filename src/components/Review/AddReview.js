import '../Menu/ConfirmMenuItem.css';
import { useAuth } from '../../utils/auth';
import RatingStarInput from './RatingStarInput';
import { useState } from 'react';
import ReviewAPI from '../../APIs/ReviewApi';

function AddReview(props){
    const auth = useAuth();
    const [rate, setRate] = useState(0);
    const [review, setReview] = useState(
        {
              restaurantId: props.restaurantId,
              userId: auth?.user?.accountId,
              rating: 0,
              review: ""
        });
       
        

        const changeHandler =(event) =>{
            event.preventDefault();
            const{name, value} = event.target;        
            setReview((previous)=>{
                return {...previous, [name]: value}
            })        
        };

    
        const submitHandler = e =>{
            e.preventDefault();
            review.rating = rate;
            ReviewAPI.createReview(review);          
        }
    
    const handleClosePopup = (event) =>{
        event.preventDefault();
        {props.closePopup(false)}
    }
    return(
        <div className="confirm-popup-container">
          <div className='background-container'>
             <button className='close-button' onClick={handleClosePopup}>X</button> <br/>
        
           
             <div className="form-container">
            <h3>Add your review</h3><br/>
            <form onSubmit={submitHandler}>     
                
                <div>
                    <h4 className='rating-title'> Rating </h4><br/>
                    <RatingStarInput ratingInput={setRate} />                
                </div><br/><br/>
                 
                               
                <div>
                   <label htmlFor="userRole">Place your review</label><br/>
                       <textarea rows="6" cols="45" 
                       id='message' 
                       type='text' 
                       name="review" onChange={changeHandler}>
                       </textarea><br/><br/>                  
                </div>
                               
               <button type="submit">Send</button>
     
        </form>
        </div>
    </div>
    </div>
    )
}
export default AddReview;