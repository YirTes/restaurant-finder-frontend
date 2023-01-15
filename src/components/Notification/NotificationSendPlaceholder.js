import { useState } from "react";
import '../Chat/Chat.css';

const SendMessagePlaceholder = (props) => {
    const [message, setMessage] = useState('');
    const [destinationUsername, setDestinationUsername] = useState('');

    if(!props.username){
        return <></>
    }
    const onMessageSend = () =>{
        if(!message){
            alert('Please type a message!');
        }
        props.onMessageSend({ 'text': message, 'to': destinationUsername});
        setMessage(''); 
    }

    const onSubmit = (event) => {
        event.preventDefault();
    }
    
    return(
        <div className="new-notification-container">
        <form onSubmit={onSubmit}>

             <label htmlFor="destUsername">To:</label><br />

            <input id='destUsername' type='text' onChange={(event) =>
            setDestinationUsername(event.target.value)}>
                </input><br />
            
            {/* <label htmlFor="message">Message:</label><br />
            <input id='message' type='text' onChange={(event) =>
            setMessage(event.target.value)} value={message}>
            </input> */}
            <label htmlFor="message">Message:</label><br />
            <textarea rows="6" cols="70" id='message' type='text' onChange={(event) =>
            setMessage(event.target.value)} value={message}>
            </textarea>
            <br />  <br />
           
            <button className='notification-send-btn' onClick={onMessageSend}>Send</button>

        </form>
        </div>
    )
   
}
export default SendMessagePlaceholder;