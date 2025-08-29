import React from "react";
import { MdAttachFile, MdSend, MdExitToApp } from "react-icons/md";
import { formatTimestamp } from "../config/Helper";

export const ChatContent = ({ 
  messages, 
  input, 
  setInput, 
  sendMessage, 
  handleLogout, 
  roomId, 
  currentUser, 
  inputRef, 
  chatBoxRef 
}) => {
  return (
    <>
      <style jsx>{`
        .chat-input {
          background: rgba(64, 64, 64, 0.8);
          border: 1px solid rgba(115, 115, 115, 0.5);
          transition: all 0.3s ease;
        }
        .chat-input:focus {
          background: rgba(64, 64, 64, 1);
          border-color: #06b6d4;
          box-shadow: 0 0 0 2px rgba(6, 182, 212, 0.2);
        }
        .btn-send {
          background: rgba(34, 197, 94, 0.9);
          transition: all 0.3s ease;
        }
        .btn-send:hover {
          background: rgba(34, 197, 94, 1);
          box-shadow: 0 0 15px rgba(34, 197, 94, 0.4);
        }
        .btn-attach {
          background: rgba(168, 85, 247, 0.9);
          transition: all 0.3s ease;
        }
        .btn-attach:hover {
          background: rgba(168, 85, 247, 1);
          box-shadow: 0 0 15px rgba(168, 85, 247, 0.4);
        }
        .btn-logout {
          background: rgba(239, 68, 68, 0.9);
          transition: all 0.3s ease;
        }
        .btn-logout:hover {
          background: rgba(239, 68, 68, 1);
          box-shadow: 0 0 15px rgba(239, 68, 68, 0.4);
        }
        .message-bubble {
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .scrollbar-custom::-webkit-scrollbar {
          width: 8px;
        }
        .scrollbar-custom::-webkit-scrollbar-track {
          background: rgba(64, 64, 64, 0.3);
          border-radius: 10px;
        }
        .scrollbar-custom::-webkit-scrollbar-thumb {
          background: rgba(6, 182, 212, 0.6);
          border-radius: 10px;
        }
        .scrollbar-custom::-webkit-scrollbar-thumb:hover {
          background: rgba(6, 182, 212, 0.8);
        }
      `}</style>
      
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-700 flex-shrink-0">
          <div className="flex items-center gap-6">
            <div>
              <span className="text-gray-400">Room:</span>
              <span className="text-green-400 font-semibold ml-2">{roomId}</span>
            </div>
            <div>
              <span className="text-gray-400">User:</span>
              <span className="text-purple-400 font-semibold ml-2">{currentUser}</span>
            </div>
          </div>
          <button 
            onClick={handleLogout} 
            className="btn-logout px-4 py-2 rounded-full text-white font-medium flex items-center gap-2"
          >
            <MdExitToApp size={16} />
            Leave
          </button>
        </div>

        {/* Messages Area - Flexible height that takes remaining space */}
        <div 
          ref={chatBoxRef}
          className="flex-1 overflow-y-auto scrollbar-custom px-2 mb-4"
        >
          <div className="flex flex-col space-y-3 pb-4">
            {messages && messages.length > 0 ? (
              messages.map((message, index) => (
                <div 
                  key={index} 
                  className={`flex ${message.sender === currentUser ? "justify-end" : "justify-start"}`}
                >
                  <div 
                    className={`message-bubble max-w-sm lg:max-w-md xl:max-w-lg p-4 rounded-2xl shadow-lg ${
                      message.sender === currentUser 
                        ? "bg-gradient-to-r from-green-600/80 to-green-500/80" 
                        : "bg-gradient-to-r from-gray-700/80 to-gray-600/80"
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <img 
                        className="h-8 w-8 rounded-full flex-shrink-0" 
                        src="https://avatar.iran.liara.run/public/49" 
                        alt="User avatar" 
                      />
                      <div className="flex flex-col gap-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-200">{message.sender}</p>
                        <p className="text-sm text-white break-words leading-relaxed">{message.content}</p>
                        <p className="text-xs text-gray-300 opacity-75">
                          {message.timestamp ? formatTimestamp(message.timestamp) : 'Just now'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex items-center justify-center h-32 text-gray-500">
                <p>No messages yet. Start the conversation!</p>
              </div>
            )}
          </div>
        </div>

        {/* Message Input - Fixed at bottom */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="flex-1 flex items-center gap-2 bg-gray-800/50 rounded-full p-2 border border-gray-600/50">
            <input 
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              type="text" 
              placeholder="Type your message here..." 
              className="chat-input flex-1 px-4 py-3 rounded-full text-white placeholder-gray-400 outline-none"
            />
            
            <button className="btn-attach p-2 rounded-full text-white flex items-center justify-center">
              <MdAttachFile size={18} />
            </button>
          </div>
          
          <button 
            onClick={sendMessage}  
            className="btn-send p-3 rounded-full text-white flex items-center justify-center"
          >
            <MdSend size={18} />
          </button>
        </div>
      </div>
    </>
  );
};