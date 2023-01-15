import '../Notification/Notifications.css';

const MessageReceived = (props) => {
    return(
        <div className='notification-container'>
            {/* {props.from} */}
            <b>{props.from}</b>: {props.text} {props.direct ?<b>(direct)</b>: ''}
        </div>
    ) 
};
const ChatMessagesPlaceholder = (props) => {
    return(
        <>
        <h2>News feeds</h2>
        <h1>{props.messagesReceived.length}</h1>
        <h1>{console.log(props.messagesReceived.length)}</h1>
        {props.messagesReceived
            .filter(message => message.from !== props.username)
            .map(message =>
                 <MessageReceived key={message.id} from={message.from} direct={message.to === props.username} text={message.text} />)
        }
        </>
    );
}
export default ChatMessagesPlaceholder;