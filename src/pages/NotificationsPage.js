import { useEffect, useState } from 'react';
import SockJS from 'sockjs-client';
import Stomp from 'stompjs';
import {v4 as uuidv4} from 'uuid';
import '../components/Chat/Chat.css';
import { useAuth } from "../utils/auth";
import NavBar from '../components/Navbar';
import SendMessagePlaceholder from '../components/Notification/NotificationSendPlaceholder';
import ChatMessagesPlaceholder from '../components/Notification/NotificationMessagePlaceholder';


const ENDPOINT = "http://localhost:8080/ws";


function NotificationsPage() {

const auth = useAuth();

const [stompClient, setStompClient] = useState();
const [username, setUsername] = useState();
const [messagesReceived, setMessagesReceived] = useState([]);
const [compose, setCompose] = useState(false);

useEffect(() =>{

setUsername(auth?.user?.sub);
const socket = SockJS(ENDPOINT);
const stompClient = Stomp.over(socket);
stompClient.connect({}, () => {
    stompClient.subscribe('/topic/publicmessages', (data) =>{
    console.log(data);
    onMessageReceived(data);
  });
  // if(auth?.user?.roles.includes("ADMIN")){
  //   stompClient.subscribe('/topic/publicmessages', (data) =>{
  //     console.log(data);
  //     onMessageReceived(data);
  //   });
  // }
 
  // stompClient.subscribe(`/user/${auth?.user?.sub}/queue/inboxmessages`, (data)=>{
  //       onMessageReceived(data);  
  // });
});

setStompClient(stompClient);

}, []);

//Admin send notification to all or subscribed ones
const sendMessage = (newMessage) => {

  const payload = {'id': uuidv4(), 'from': username, 'to': newMessage.to, 'text': newMessage.text };
  
  if (payload.to){

    stompClient.send(`/user/${payload.to}/queue/inboxmessages`,{}, JSON.stringify(payload));
   
  }else{
    stompClient.send('/topic/publicmessages', {}, JSON.stringify(payload));
  }
}; 

const onMessageReceived = (data) =>{
  const message = JSON.parse(data.body);
  setMessagesReceived(messagesReceived => [...messagesReceived, message]);
}

const handleCompose = (event) => {
    event.preventDefault();
    setCompose(!compose);  
}



  return (
    <>
    <NavBar/>
    <div className='chat-container'>  
    <div className='fixed-container'>   

   {(() => {  
    
    
    if(auth?.user?.roles?.length >= 1){
       
        return(
          <>
           
            {(() => {
               if(auth?.user?.roles?.includes("ADMIN")){
                return(
                  <>
                    {/* this sets the user */}
                    <button onClick={handleCompose}>Compose</button>                   
                     <br></br> 

                     {/* this sents the message and destination of the notification message */}
                     {/* <SendMessagePlaceholder username={username} onMessageSend={sendMessage}/> */}
                     <SendMessagePlaceholder username={compose} onMessageSend={sendMessage}/>
                    <br></br>                
                  </>              
                 )
               } else if(auth?.user?.roles?.includes("CUSTOMER")){
                return(
                  <></> 
                )
               }
              })()}

           <ChatMessagesPlaceholder username={username} messagesReceived={messagesReceived}/>
        </>         

        )
       }else{
        return(
          <>          
         
          </>
          
       )
       }

   })()}
     
    </div>
    </div>
    </>
  );
}

export default NotificationsPage;
