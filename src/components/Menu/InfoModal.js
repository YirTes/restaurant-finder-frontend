import '../Menu/InfoModal.css';
function InfoModal(props){
    return(
        <div className="info-popup-container">
            <div>
            
            <p>
            <img className='info-pic' src={require('../../images/Gluten_Free_Logo.webp')} />
                <p>{props.menuItemInfo}</p></p>
               
            </div>
            
         </div>
    );
}
export default InfoModal;