import React, { useEffect, useRef, useState } from "react";
import { MdAttachFile, MdSend } from "react-icons/md";
import { useNavigate } from "react-router";
import SockJS from "sockjs-client";
import { Stomp } from "@stomp/stompjs";
import toast from "react-hot-toast";
import useChatContext from "../context/ChatContext";
import { getMessagess } from "../services/RoomService";
import { baseURL } from "../config/AxiosHelper";
import { formatTimestamp } from "../config/Helper";
import { NeonHero } from "./NeonHero";
import { GlowCard } from "./GlowCard";
import { ChatContent } from "./ChatContent";

const ChatPage = () => {
  const { roomId, currentUser, connected, setConnected, setRoomId, setCurrentUser } = useChatContext();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);
  const chatBoxRef = useRef(null);
  const [stompClient, setStompClient] = useState(null);

  // Redirect to home if not connected
  useEffect(() => {
    if (!connected) {
      navigate("/");
    }
  }, [connected, navigate]);

  // Load previous messages
  useEffect(() => {
    const loadMessages = async () => {
      if (!connected || !roomId) return;
      
      try {
        setLoading(true);
        console.log("Loading messages for room:", roomId);
        const messagesData = await getMessagess(roomId);
        console.log("Loaded messages:", messagesData);
        
        if (Array.isArray(messagesData)) {
          setMessages(messagesData);
        } else {
          console.warn("Messages data is not an array:", messagesData);
          setMessages([]);
        }
      } catch (error) {
        console.error("Error loading messages:", error);
        toast.error("Failed to load previous messages");
        setMessages([]); // Set empty array as fallback
      } finally {
        setLoading(false);
      }
    };

    loadMessages();
  }, [roomId, connected]);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (chatBoxRef.current && messages.length > 0) {
      setTimeout(() => {
        chatBoxRef.current.scroll({
          top: chatBoxRef.current.scrollHeight,
          behavior: "smooth",
        });
      }, 100); // Small delay to ensure DOM is updated
    }
  }, [messages]);

  // Initialize WebSocket connection
  useEffect(() => {
    if (!connected || !roomId) return;

    const connectWebSocket = () => {
      try {
        const sock = new SockJS(`${baseURL}/chat`);
        const client = Stomp.over(sock);
        
        // Add connection timeout and error handling
        client.connect(
          {},
          () => {
            console.log("WebSocket connected successfully");
            setStompClient(client);
            toast.success("Connected to chat room");
            
            // Subscribe to room messages
            client.subscribe(`/topic/room/${roomId}`, (message) => {
              try {
                const newMessage = JSON.parse(message.body);
                console.log("Received message:", newMessage);
                setMessages((prev) => [...prev, newMessage]);
              } catch (error) {
                console.error("Error parsing message:", error);
              }
            });
          },
          (error) => {
            console.error("WebSocket connection error:", error);
            toast.error("Failed to connect to chat room");
          }
        );
      } catch (error) {
        console.error("Error setting up WebSocket:", error);
        toast.error("Failed to initialize chat connection");
      }
    };

    connectWebSocket();
    
    // Cleanup function
    return () => {
      if (stompClient) {
        console.log("Disconnecting WebSocket");
        stompClient.disconnect();
      }
    };
  }, [roomId, connected]);

  // Send message handler
  const sendMessage = () => {
    if (!stompClient || !connected || !input.trim()) return;
    
    try {
      const message = {
        sender: currentUser,
        content: input.trim(),
        roomId: roomId,
        timestamp: new Date().toISOString()
      };
      
      console.log("Sending message:", message);
      stompClient.send(`/app/sendMessage/${roomId}`, {}, JSON.stringify(message));
      setInput("");
      
      // Focus back on input after sending
      if (inputRef.current) {
        inputRef.current.focus();
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message");
    }
  };

  // Handle logout/leave room
  const handleLogout = () => {
    try {
      if (stompClient) {
        stompClient.disconnect();
      }
      setStompClient(null);
      setConnected(false);
      setCurrentUser("");
      setRoomId("");
      setMessages([]);
      navigate("/");
    } catch (error) {
      console.error("Error during logout:", error);
    }
  };

  return (
    <>
      <style jsx>{`
        .orb {
          position: absolute;
          width: 40vmin;
          height: 40vmin;
          border-radius: 50%;
          filter: blur(30px);
          opacity: 0.6;
          animation: float 18s ease-in-out infinite;
          mix-blend-mode: screen;
        }
        .orb-1 {
          top: -10%;
          left: -10%;
          background: radial-gradient(closest-side, rgba(34, 197, 94, 0.35), transparent 70%);
          animation-delay: 0s;
        }
        .orb-2 {
          bottom: -12%;
          right: -15%;
          background: radial-gradient(closest-side, rgba(6, 182, 212, 0.25), transparent 70%);
          animation-delay: 4s;
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(5%, -6%) scale(1.08); }
        }
      `}</style>

      <main className="min-h-screen bg-neutral-950 text-neutral-100 relative overflow-hidden">
        {/* Ambient background orbs */}
        <div className="pointer-events-none absolute inset-0">
          <span className="orb orb-1" />
          <span className="orb orb-2" />
        </div>
        
        <div className="relative h-screen w-screen p-8">
          <div className="h-full w-full grid grid-cols-5 gap-8 items-center">
            {/* Left 2/5 - Same positioning as JoinCreateChat */}
            <div className="col-span-2 h-full flex items-center justify-center">
              <NeonHero />
            </div>
            
            {/* Right 3/5 - Same structure as JoinCreateChat */}
            <div className="col-span-3 h-full flex items-center pr-16 pt-16 pb-16">
              <div className="w-full h-full">
                <GlowCard>
                  {loading ? (
                    <div className="flex items-center justify-center h-64">
                      <div className="text-gray-400">Loading messages...</div>
                    </div>
                  ) : (
                    <ChatContent 
                      messages={messages}
                      input={input}
                      setInput={setInput}
                      sendMessage={sendMessage}
                      handleLogout={handleLogout}
                      roomId={roomId}
                      currentUser={currentUser}
                      inputRef={inputRef}
                      chatBoxRef={chatBoxRef}
                    />
                  )}
                </GlowCard>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default ChatPage;