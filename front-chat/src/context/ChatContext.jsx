import { createContext, useContext, useState } from "react";

const   ChatContext=createContext();
export const ChatProvider=({children})=>{

    const [roomId, setRoomId]=useState("");
    const [currentUser, setCurrentUser]=useState("");
    const [password, setPassword]=useState("")
    const [connected, setConnected]=useState(false);

    return(<ChatContext.Provider
     value={{roomId,
        currentUser,
        password,
        connected,
        setRoomId,   
        setCurrentUser,
        setPassword,
        setConnected}}
     >{children}</ChatContext.Provider>
    );
};
const useChatContext = () => useContext(ChatContext);
export default useChatContext