import '../Menu/ConfirmMenuItem.css';
import CreateMenuItem from '../Menu/CreateMenuItem';
function ConfirmMenuItem(props){
    const handleClosePopup = (event) =>{
        event.preventDefault();
        {props.closePopup(false)}
    }
    return(
        
        <div className="confirm-popup-container">
            <div className='background-container'>
            <button className='close-button' onClick={handleClosePopup}>X</button>
            <br/>
            <CreateMenuItem restaurant={props.restaurant}/>
        </div>
        </div>
    );
}
export default ConfirmMenuItem;