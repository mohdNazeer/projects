import "./Message.css"
const Message = ({ message,mine }) => {
    return (
        <div className={`flex ${mine?"right":"left"}`} id="message-container">
            <p style={{fontSize:"1rem"}}>{message.message}</p>
            <div className="flex" id="message-container-sec2">
                <p id="msg-sec2-p" style={{fontWeight:"normal"}}>{message.sender}</p>
                <small>{message.time}</small>
            </div>
        </div>
    )
}

export default Message