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
        <form onSubmit={onSubmit}>
             <label htmlFor="destUsername">To:</label><br />
            <input id='destUsername' type='text' onChange={(event) =>
            setDestinationUsername(event.target.value)}></input><br />
            
            <label htmlFor="message">Message:</label><br />
            <input id='message' type='text' onChange={(event) =>
            setMessage(event.target.value)} value={message}></input>
            <br />  <br />
           
            <button className='send-button' onClick={onMessageSend}>Send</button>


        </form>
    )
   
}
export default SendMessagePlaceholder;