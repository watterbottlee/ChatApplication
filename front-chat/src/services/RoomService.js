import { httpClient } from "../config/AxiosHelper";

export const createRoomApi= async (roomDetail) =>{

    const respone=await httpClient.post(`api/v1/rooms`,roomDetail,{
        headers:{
            "Content-Type": "application/json",
        }
    });
    return respone.data;
};

export const joinChatApi = async (roomRequest) => {
    console.log("object is",roomRequest)    
    const response = await httpClient.post(`/api/v1/rooms/room`, roomRequest, { 
        headers: {
            "Content-Type": "application/json"
        }
    });
    console.log("response is",response.data)
    return response.data;
};

export const getMessagess = async (roomRequest, size = 50, page = 0) => {
    
    const response = await httpClient.get(`/api/v1/rooms/messages?size=${size}&page=${page}`, {
        data: roomRequest,
        headers: {
            "Content-Type": "application/json"
        }
    });
    return response.data;
};