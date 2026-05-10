import { useEffect, useState } from "react";
import "../styles/chatBox.css";
import axios from "axios";

export default function ChatBox({ sender, receiver }) {
  const [allMessages, setAllMessages] = useState([]);
  const [message, setMessage] = useState({
    content: "",
    sendDate: new Date(),
    sender_id: sender.id,
    receiver_id: receiver.id,
  });

  useEffect(() => {
    async function getAllPreviousMessages() {
      try {
        const response = await axios.get("http://localhost:8000/messages", {
          params: { senderId: sender.id, receiverId: receiver.id },
        });

        console.log(response);

        setAllMessages(response.data.messages);
      } catch (err) {
        console.error(err);
      }
    }

    getAllPreviousMessages();
  }, []);

  function changeHandler(e) {
    setMessage((oldValue) => {
      return { ...oldValue, content: e.target.value };
    });
  }

  async function sendMessageFunction() {
    console.log(message);
    try {
      const postMessage = { ...message };
      postMessage.sendDate = new Date();
      const response = await axios.post(
        "http://localhost:8000/messages",
        postMessage
      );

      setMessage((oldValue) => {
        return { ...oldValue, content: "" };
      });
      setAllMessages((oldValue) => [postMessage, ...oldValue]);
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <div className="chat-box-main-div">
      <div className="chat-header">
        <div style={{ display: "flex", gap: "10px" }}>
          <img
            style={{ width: "50px", height: "50px" }}
            src={
              receiver.image !== null
                ? receiver.image
                : "https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
            }
          />
          <p>
            {receiver.firstName} {receiver.lastName}
          </p>
        </div>
      </div>
      <div className="chat">
        {allMessages.map((message) => {
          return (
            <div
              className={
                message.sender_id == sender.id
                  ? "your-message"
                  : "receiver-message"
              }
              style={{ display: "flex", gap: "10px" }}
            >
              <img
                style={{ width: "50px", height: "50px" }}
                src={
                  receiver.image !== null
                    ? receiver.image
                    : "https://www.iconpacks.net/icons/2/free-user-icon-3296-thumb.png"
                }
              />
              <div>
                {message.sender_id === sender.id ? (
                  <p>
                    {sender.firstName} {sender.lastName}
                  </p>
                ) : (
                  <p>
                    {receiver.firstName} {receiver.lastName}
                  </p>
                )}
                <p>{message.content}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="chat-sender">
        <input
          type="text"
          onChange={(e) => {
            changeHandler(e);
          }}
          value={message.content}
        />
        <button onClick={sendMessageFunction}>Send</button>
      </div>
    </div>
  );
}
