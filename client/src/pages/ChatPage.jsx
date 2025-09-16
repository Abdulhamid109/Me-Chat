import { useEffect, useRef, useState } from "react";
import socketIO from "socket.io-client";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";
import ReactScrollToBottom from "react-scroll-to-bottom";

const ChatPage = () => {
  const username = useSelector((state) => state.user.username);
  const socketRef = useRef(null);
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]); // ✅ store all chat messages

  const sendMessage = () => {
    if (!message.trim()) return;
    socketRef.current.emit("message", {
      message,
      id: socketRef.current.id,
    });
    setMessage("");
  };

  useEffect(() => {
    if (!socketRef.current) {
      socketRef.current = socketIO("http://localhost:3000");

      socketRef.current.on("connect", () => {
        console.log("Connected...");
        socketRef.current.emit("joined", username);

        socketRef.current.on("welcome_message", (msg) => {
          toast.success(`${msg} Dear ${username}`);
        });

        socketRef.current.on("userJoined", (msg) => {
          console.log(msg);
        });

        socketRef.current.on("chodd", (msg) => {
          console.log(msg);
        });
      });
    }

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current = null;
      }
    };
  }, [username]);

  // ✅ Listen for messages
  useEffect(() => {
    if (socketRef.current) {
      socketRef.current.on("sendMessage", ({ username, message, id }) => {
        setMessages((prev) => [...prev, { username, message, id }]);
      });
    }
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-white">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 shadow-lg">
        <h1 className="text-2xl font-bold">Chat as {username}</h1>
      </div>

      {/* Messages Section */}
      <ReactScrollToBottom className="flex-1 p-6 overflow-y-auto space-y-3">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex ${
              msg.id === socketRef.current?.id
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-2xl shadow-md ${
                msg.id === socketRef.current?.id
                  ? "bg-indigo-600 text-white rounded-br-none"
                  : "bg-gray-700 text-gray-200 rounded-bl-none"
              }`}
            >
              {msg.id !== socketRef.current?.id && (
                <p className="text-sm text-gray-400 mb-1">{msg.username}</p>
              )}
              <p>{msg.message}</p>
            </div>
          </div>
        ))}
      </ReactScrollToBottom>

      {/* Input Section */}
      <div className="p-4 border-t border-gray-700 bg-gray-800 flex items-center space-x-3">
        <input
          type="text"
          placeholder="Enter your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="flex-1 px-4 py-2 rounded-2xl bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={sendMessage}
          className="px-4 py-2 bg-indigo-600 rounded-2xl hover:bg-indigo-700 transition"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatPage;
