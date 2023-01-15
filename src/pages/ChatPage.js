// import { useEffect, useState } from 'react';
// import SockJS from 'sockjs-client';
// import Stomp from 'stompjs';
// import {v4 as uuidv4} from 'uuid';
// import '../components/Chat/Chat.css';
// import ComposeMessage from '../components/Chat/UsernamePlaceholder';
// import SendMessagePlaceholder from '../components/Chat/SendMessagePlaceholder';
// import ChatMessagesPlaceholder from '../components/Chat/ChatMessagesPlaceholder';
// import { useAuth } from "../utils/auth";
// import NavBar from '../components/Navbar';



// const ENDPOINT = "http://localhost:8080/ws";


// function ChatPage() {

// const auth = useAuth();
// const [stompClient, setStompClient] = useState();
// const [username, setUsername] = useState();
// const [messagesReceived, setMessagesReceived] = useState([]);

// useEffect(() =>{
//   //web socket client
// const socket = SockJS(ENDPOINT);
// //set stomp to use web socket
// const stompClient = Stomp.over(socket);
// stompClient.connect({}, () => {
//   stompClient.subscribe('/topic/publicmessages', (data) =>{
//     console.log(data);
//     onMessageReceived(data);
//   });
// });
// setStompClient(stompClient);
// console.log("somp client log" + JSON.stringify(stompClient));
// }, []);

// const sendMessage = (newMessage) => {
//   const payload = {'id': uuidv4(), 'from': username, 'to': newMessage.to,
//   'text': newMessage.text };
//   console.log("payload id log " + payload.id);
//   if (payload.to){
//     stompClient.send(`/user/${payload.to}/queue/inboxmessages`,{}, JSON.stringify(payload));
//     console.log("cut the losses " + JSON.stringify(payload));
//   }else{
//     stompClient.send('/topic/publicmessages', {}, JSON.stringify(payload));
//   }
// }; 

// const onMessageReceived = (data) =>{
//   const message = JSON.parse(data.body);
//   setMessagesReceived(messagesReceived => [...messagesReceived, message]);
// }
// const onUsernameInformed = (username) => {
//   setUsername(username);
//   stompClient.subscribe(`/user/${username}/queue/inboxmessages`, (data)=>{
//     onMessageReceived(data);
//   })
// }
//   return (
//     <><NavBar/>
//     <div className='chat-container'>  
//     <p>{auth?.user?.sub}</p>  
//       <ComposeMessage username={username} onUsernameInformed={onUsernameInformed}/>
//       <br></br> 
//       <SendMessagePlaceholder username={username} onMessageSend={sendMessage}/>
//       <br></br>
//       <ChatMessagesPlaceholder username={username} messagesReceived={messagesReceived}/>
//     </div>
//     </>
//   );
// }

// export default ChatPage;
