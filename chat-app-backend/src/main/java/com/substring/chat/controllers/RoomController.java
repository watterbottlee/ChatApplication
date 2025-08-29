package com.substring.chat.controllers;

import com.substring.chat.config.AppConstants;
import com.substring.chat.entities.Message;
import com.substring.chat.entities.Room;
import com.substring.chat.payloads.RoomRequest;
import com.substring.chat.repositories.RoomRepository;

import java.util.List;

import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@Slf4j
@RestController
@RequestMapping("api/v1/rooms")
@CrossOrigin(
		origins= AppConstants.FRONT_END_BASE_URL,
		allowedHeaders = "*",
        methods = {RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE})
public class RoomController {

    private final RoomRepository roomRepository;

    public RoomController(RoomRepository roomRepository){
        this.roomRepository=roomRepository;
    }
    //create room
    @PostMapping
    public ResponseEntity<?> creteRoom(@RequestBody RoomRequest roomRequest){
        if(roomRepository.findByRoomId(roomRequest.getRoomId()) != null){
            //room is already there.
            return ResponseEntity.badRequest().body("room already exists");
        }
        //create new room
        Room room = new Room();
        room.setRoomId(roomRequest.getRoomId());
        room.setPassword(roomRequest.getPassword());

        Room savedRoom = roomRepository.save(room);
        return ResponseEntity.status(HttpStatus.CREATED).body(room);

        }
    @PostMapping("/room")
    public ResponseEntity<?> joinRoom(@RequestBody RoomRequest roomRequest){
        log.info("someone called this method");
    	Room room = roomRepository.findByRoomId(roomRequest.getRoomId());
    	if(room==null) {
            log.info("room not found");
    		return ResponseEntity.badRequest().body("room not found");
    	}else{
            if(room.getPassword().equals(roomRequest.getPassword())){
                log.info("got the room , returned it");
                return ResponseEntity.ok(room);
            }else{
                return ResponseEntity.ok("wrong password");
            }
        }
    }
    //get messages of room
    @GetMapping("/messages")
    public ResponseEntity<List<Message>> getMessages(
    		@RequestParam(value="page",defaultValue	="0", required = false) int page,
    		@RequestParam(value="size",defaultValue ="20", required = false) int size,
            @RequestBody RoomRequest roomRequest){
    	Room room = roomRepository.findByRoomId(roomRequest.getRoomId());
    	if(room == null) {
    		return ResponseEntity.badRequest().build();
    	}
    	//get messages:
    	//pagination
    	List<Message> messages	= room.getMessages();
    	int start=Math.max(0, messages.size()-(page+1)*size);
    	int end =Math.min(messages.size(), start+size);
    	
    	List<Message> paginatedMessages=messages.subList(start,end);
    	return ResponseEntity.ok(paginatedMessages);
    }
}
