const Message = ({ message }) => {
  return (
    <div className="message">
      <strong>{message.user}:</strong> {message.text}
      <div className="time">{message.time}</div>
    </div>
  );
};

export default Message;
