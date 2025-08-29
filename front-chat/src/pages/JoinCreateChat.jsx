import React, { useState } from "react";
import chatIcon from "../assets/chat.png";
import toast from "react-hot-toast";
import { createRoomApi, joinChatApi } from "../services/RoomService";
import useChatContext from "../context/ChatContext";
import { useNavigate } from "react-router";
import { NeonHero } from "./NeonHero";
import { GlowCard } from "./GlowCard";
import { JoinCreateForm } from "./JoinCreateForm";

const JoinCreateChat = () => {
  const [detail, setDetail] = useState({
    roomId: "",
    userName: "",
    password: ""
  });

  const { setRoomId, setCurrentUser, setPassword, setConnected } = useChatContext();
  const navigate = useNavigate();

  function handleFormInputChange(event) {
    setDetail({
      ...detail,
      [event.target.name]: event.target.value,
    });
  }

  function validateForm() {
    if (detail.roomId === "" || detail.userName === "" || detail.password === "") {
      toast.error("Invalid Input !!");
      return false;
    }
    return true;
  }

  async function joinChat() {
    if (validateForm()) {
      try {
        const roomRequest = {
          roomId: detail.roomId,
          password: detail.password
        };
        const room = await joinChatApi(roomRequest);
        toast.success("joined..");
        setCurrentUser(detail.userName);
        setRoomId(detail.roomId);
        setPassword(detail.password);
        setConnected(true);
        navigate("/chat");
      } catch (error) {
        if (error.status == 400) {
          toast.error(error.response.data);
        } else {
          toast.error("Error in joining room");
        }
        console.log(error);
      }
    }
  }

  async function createRoom() {
    if (validateForm()) {
      console.log(detail);
      try {
        const roomRequest = {
          roomId: detail.roomId,
          password: detail.password
        };
        const response = await createRoomApi(roomRequest);
        console.log(response);
        toast.success("Room Created Successfully !!");
        setCurrentUser(detail.userName);
        setRoomId(response.roomId);
        setPassword(detail.password);
        setConnected(true);
        navigate("/chat");
      } catch (error) {
        console.log(error);
        if (error.status == 400) {
          toast.error("Room already exists !!");
        } else {
          toast.error("Error in creating room");
        }
      }
    }
  }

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
            {/* Left 2/5 */}
            <div className="col-span-2 h-full flex items-center justify-center">
              <NeonHero />
            </div>
            
            {/* Right 3/5 */}
            <div className="col-span-3 h-full flex items-center pr-16 pt-16 pb-16">
              <div className="w-full h-full">
                <GlowCard>
                  <JoinCreateForm 
                    detail={detail}
                    onChange={handleFormInputChange}
                    onJoin={joinChat}
                    onCreate={createRoom}
                    chatIcon={chatIcon}
                  />
                </GlowCard>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default JoinCreateChat;