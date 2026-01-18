
// import React, { useState, useEffect } from "react";
// import { FaRobot } from "react-icons/fa";
// import { IoIosSend } from "react-icons/io";
// import "./ChatbotOption.css";

// const API_URL = "http://127.0.0.1:8000";

// const ChatbotOption = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [messages, setMessages] = useState([
//     {
//       from: "bot",
//       text: "Hey there 👋 I’m here to help you with questions about PCOS, menarche, and menopause. What would you like to know today?",
//     },
//   ]);
//   const [input, setInput] = useState("");
//   const [chatHistory, setChatHistory] = useState([]);
//   const [threadId, setThreadId] = useState(null);

//   const userId = localStorage.getItem("userId");

//   const loadThreads = async () => {
//     try {
//       const res = await fetch(`${API_URL}/threads?user_id=${userId}`);
//       const data = await res.json();
//       setChatHistory(
//         data.threads.map((id, index) => ({
//           id,
//           title: `Chat ${index + 1}`,
//           messages: [],
//         }))
//       );
//     } catch (err) {
//       console.error("Error fetching threads:", err);
//     }
//   };

//   useEffect(() => {
//     if (isOpen && userId) {
//       loadThreads();
//     }
//   }, [isOpen, userId]);

//   const handleNewChat = async () => {
//     try {
//       const res = await fetch(`${API_URL}/new_thread`, { method: "POST" });
//       const data = await res.json();
//       setThreadId(data.thread_id);
//       setMessages([
//         {
//           from: "bot",
//           text: "Hey there 👋 I’m here to help you with questions about PCOS, menarche, and menopause. What would you like to know today?",
//         },
//       ]);
//       loadThreads();
//     } catch (err) {
//       console.error("Error creating new chat:", err);
//     }
//   };

//   const handleHistoryClick = async (chat) => {
//     try {
//       const res = await fetch(`${API_URL}/conversation/${chat.id}`);
//       const data = await res.json();
//       setThreadId(chat.id);
//       setMessages(
//         data.messages.map((m) => ({
//           from: m.role === "assistant" ? "bot" : "user",
//           text: m.content,
//         }))
//       );
//     } catch (err) {
//       console.error("Error loading chat:", err);
//     }
//   };

//   const handleSend = async () => {
//     if (input.trim() === "" || !userId) return;

//     const userMsg = { from: "user", text: input };
//     setMessages((prev) => [...prev, userMsg]);
//     const tempInput = input;
//     setInput("");

//     try {
//       let currentThreadId = threadId;
//       if (!currentThreadId) {
//         const res = await fetch(`${API_URL}/new_thread`, { method: "POST" });
//         const data = await res.json();
//         currentThreadId = data.thread_id;
//         setThreadId(currentThreadId);
//         loadThreads();
//       }

//       const response = await fetch(
//         `${API_URL}/chat_stream?thread_id=${currentThreadId}&message=${encodeURIComponent(
//           tempInput
//         )}`
//       );

//       const reader = response.body.getReader();
//       const decoder = new TextDecoder();
//       let botReply = "";

//       while (true) {
//         const { done, value } = await reader.read();
//         if (done) break;

//         const chunk = decoder.decode(value, { stream: true });
//         const lines = chunk.split("\n\n");

//         for (const line of lines) {
//           if (line.startsWith("data:")) {
//             const jsonStr = line.replace("data: ", "");
//             const parsed = JSON.parse(jsonStr);
//             botReply += parsed.chunk;

            
//             setMessages((prev) => {
//               const updated = [...prev];
//               if (updated[updated.length - 1]?.from === "bot") {
//                 updated[updated.length - 1].text = botReply;
//               } else {
//                 updated.push({ from: "bot", text: botReply });
//               }
//               return updated;
//             });
//           }
//         }
//       }
//     } catch (err) {
//       console.error("Error streaming:", err);
//       setMessages((prev) => [
//         ...prev,
//         { from: "bot", text: " Streaming failed." },
//       ]);
//     }
//   };

//   const handleKeyPress = (e) => {
//     if (e.key === "Enter") handleSend();
//   };

//   const toggleChat = () => setIsOpen(!isOpen);

//   return (
//     <div className="chatbot-container">
//       <button className="chatbot-button" onClick={toggleChat}>
//         <FaRobot />
//       </button>

//       {isOpen && (
//         <div className="chatbot-fullscreen">
//           <div className="chatbot-sidebar">
//             <h2>PCOcare🌸</h2>
//             <button className="new-chat-btn" onClick={handleNewChat}>
//               + New Chat
//             </button>
//             <div className="chat-history">
//               {chatHistory.length === 0 ? (
//                 <p className="no-history">No previous chats</p>
//               ) : (
//                 chatHistory.map((chat) => (
//                   <div
//                     key={chat.id}
//                     className="chat-item"
//                     onClick={() => handleHistoryClick(chat)}
//                   >
//                     {chat.title}
//                   </div>
//                 ))
//               )}
//             </div>
//             <button className="close-btn" onClick={toggleChat}>
//               Close
//             </button>
//           </div>

//           <div className="chatbot-main">
//             <div className="chatbot-header">
//               <span>Chatbot</span>
//             </div>

//             <div className="chatbot-messages">
//               {messages.map((msg, index) => (
//                 <div
//                   key={index}
//                   className={`chat-message ${
//                     msg.from === "bot" ? "bot" : "user"
//                   }`}
//                 >
//                   <div
//                     dangerouslySetInnerHTML={{
//                       __html: msg.text
//                         .replace(/\n/g, "<br/>")
//                         .replace(
//                           /(Based on the knowledge base[:|,]?)/gi,
//                           "<br/><br/>$1"
//                         )
//                         .replace(
//                           /(https?:\/\/[^\s)]+)/g,
//                           '<a href="$1" target="_blank">$1</a>'
//                         )
//                         .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
//                         .replace(
//                           /\[REF\]/g,
//                           "<span class='ref-tag'>[REF]</span>"
//                         ),
//                     }}
//                   ></div>
//                 </div>
//               ))}
//             </div>

//             <div className="chatbot-input">
//               <input
//                 type="text"
//                 placeholder="Type a message..."
//                 value={input}
//                 onChange={(e) => setInput(e.target.value)}
//                 onKeyPress={handleKeyPress}
//               />
//               <button onClick={handleSend}>
//                 <IoIosSend />
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ChatbotOption;
import React, { useState, useEffect } from "react";
import { FaRobot } from "react-icons/fa";
import { IoIosSend } from "react-icons/io";
import "./ChatbotOption.css";

const API_URL = "http://127.0.0.1:8000";

const ChatbotOption = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: "bot",
      text: "Hey there 👋 I’m here to help you with questions about PCOS, menarche, and menopause. What would you like to know today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [threadId, setThreadId] = useState(null);
  const [isLoadingThreads, setIsLoadingThreads] = useState(false);

  const userId = localStorage.getItem("userId");

  const loadThreads = async () => {
    if (!userId) return;
    setIsLoadingThreads(true);
    try {
      const res = await fetch(`${API_URL}/threads?user_id=${userId}`);
      const data = await res.json();
      setChatHistory(
        data.threads.map((id, index) => ({
          id,
          title: `Chat ${index + 1}`,
          messages: [],
        }))
      );
    } catch (err) {
      console.error("Error fetching threads:", err);
    } finally {
      setIsLoadingThreads(false);
    }
  };

  useEffect(() => {
    if (isOpen && userId) {
      loadThreads();
    }
  }, [isOpen, userId]);

  const handleNewChat = async () => {
    try {
      const res = await fetch(`${API_URL}/new_thread`, { method: "POST" });
      const data = await res.json();
      setThreadId(data.thread_id);
      setMessages([
        {
          from: "bot",
          text: "Hey there 👋 I’m here to help you with questions about PCOS, menarche, and menopause. What would you like to know today?",
        },
      ]);
      await loadThreads();
    } catch (err) {
      console.error("Error creating new chat:", err);
    }
  };

  const handleHistoryClick = async (chat) => {
    try {
      const res = await fetch(`${API_URL}/conversation/${chat.id}`);
      const data = await res.json();
      setThreadId(chat.id);
      setMessages(
        data.messages.map((m) => ({
          from: m.role === "assistant" ? "bot" : "user",
          text: m.content,
        }))
      );
    } catch (err) {
      console.error("Error loading chat:", err);
    }
  };

  const handleDelete = async (chatId) => {
    if (!window.confirm("Are you sure you want to delete this chat?")) return;

    try {
      const res = await fetch(`${API_URL}/delete/${chatId}`, { method: "DELETE" });
      if (res.ok) {
        setChatHistory((prev) => prev.filter((chat) => chat.id !== chatId));

        if (threadId === chatId) {
          setThreadId(null);
          setMessages([
            {
              from: "bot",
              text: "Hey there 👋 I’m here to help you with questions about PCOS, menarche, and menopause. What would you like to know today?",
            },
          ]);
        }

        alert("Chat deleted successfully!");
        await loadThreads();
      } else {
        const data = await res.json();
        alert("Failed to delete chat: " + data.detail);
      }
    } catch (err) {
      console.error("Error deleting chat:", err);
      alert("Error deleting chat");
    }
  };

  const handleSend = async () => {
    if (input.trim() === "" || !userId) return;

    const userMsg = { from: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    const tempInput = input;
    setInput("");

    try {
      let currentThreadId = threadId;
      if (!currentThreadId) {
        const res = await fetch(`${API_URL}/new_thread`, { method: "POST" });
        const data = await res.json();
        currentThreadId = data.thread_id;
        setThreadId(currentThreadId);
        await loadThreads();
      }

      const response = await fetch(
        `${API_URL}/chat_stream?thread_id=${currentThreadId}&user_id=${userId}&message=${encodeURIComponent(
          tempInput
        )}`
      );

      if (!response.ok) {
        setMessages((prev) => [...prev, { from: "bot", text: "Server error." }]);
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let botReply = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n\n");

        for (const line of lines) {
          if (line.startsWith("data:")) {
            const jsonStr = line.replace("data: ", "");
            const parsed = JSON.parse(jsonStr);
            botReply += parsed.chunk;

            setMessages((prev) => {
              const updated = [...prev];
              if (updated[updated.length - 1]?.from === "bot") {
                updated[updated.length - 1].text = botReply;
              } else {
                updated.push({ from: "bot", text: botReply });
              }
              return updated;
            });
          }
        }
      }
    } catch (err) {
      console.error("Error streaming:", err);
      setMessages((prev) => [...prev, { from: "bot", text: "Streaming failed." }]);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSend();
  };

  const toggleChat = () => setIsOpen(!isOpen);

  return (
    <div className="chatbot-container">
      <button className="chatbot-button" onClick={toggleChat}>
        <FaRobot />
      </button>
      {isOpen && (
        <div className="chatbot-fullscreen">
          <div className="chatbot-sidebar">
            <h2>PCOcare🌸</h2>
            <button className="new-chat-btn" onClick={handleNewChat}>
              + New Chat
            </button>
            <div className="chat-history">
              {isLoadingThreads ? (
                <p className="loading-history">Loading chats...</p>
              ) : chatHistory.length === 0 ? (
                <p className="no-history">No previous chats</p>
              ) : (
                chatHistory.map((chat) => (
                  <div
                    key={chat.id}
                    className={`chat-item-wrapper ${
                      threadId === chat.id ? "active-chat-wrapper" : ""
                    }`}
                  >
                    <div className="chat-item" onClick={() => handleHistoryClick(chat)}>
                      {chat.title}
                    </div>
                    <button
                      className="delete-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(chat.id);
                      }}
                    >
                      🗑️
                    </button>
                  </div>
                ))
              )}
            </div>
            <button className="close-btn" onClick={toggleChat}>
              Close
            </button>
          </div>

          <div className="chatbot-main">
            <div className="chatbot-header">
              <span>Chatbot</span>
            </div>

            <div className="chatbot-messages">
              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`chat-message ${msg.from === "bot" ? "bot" : "user"}`}
                >
                  <div
                    dangerouslySetInnerHTML={{
                      __html: msg.text
                        .replace(/\n/g, "<br/>")
                        .replace(
                          /(Based on the knowledge base[:|,]?)/gi,
                          "<br/><br/>$1"
                        )
                        .replace(
                          /(https?:\/\/[^\s)]+)/g,
                          '<a href="$1" target="_blank">$1</a>'
                        )
                        .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
                        .replace(/\[REF\]/g, "<span class='ref-tag'>[REF]</span>"),
                    }}
                  ></div>
                </div>
              ))}
            </div>

            <div className="chatbot-input">
              <input
                type="text"
                placeholder="Type a message..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button onClick={handleSend}>
                <IoIosSend />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatbotOption;
