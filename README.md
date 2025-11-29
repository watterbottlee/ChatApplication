# Real-Time WebSocket Chat Application

A modern, full-stack real-time chat application built with React and Spring Boot, featuring secure room-based communication with WebSocket technology. This project demonstrates a complete implementation of WebSocket messaging with MongoDB persistence, all containerized with Docker for easy deployment.

## 📺 Demo

### Frontend Application
https://github.com/user-attachments/assets/2cf4a245-9755-4e13-8dc3-6409ee89b61e


### Backend API Testing
https://github.com/user-attachments/assets/4c3b9f6e-8694-40c1-ab17-cdd4249975da

## 🎯 Author Notes

This repository is created as a learning resource for WebSocket technology with Spring Boot and React. The project intentionally keeps things simple by not implementing complex user authentication, sessions, or JWT tokens - focusing purely on WebSocket functionality to make it accessible for students and newcomers.

**Key Design Principles:**
- Loosely coupled components for better understanding
- Clean, modern codebase with minimal complexity
- Focus on WebSocket mechanics rather than authentication layers
- Well-documented and beginner-friendly

Feel free to fork, clone, and contribute! This is an educational project designed to help developers understand real-time communication.

## ✨ Features

- **Room-Based Chat**: Create and join password-protected chat rooms with unique IDs
- **Real-Time Messaging**: Instant bidirectional communication using WebSocket (STOMP over SockJS)
- **Message History**: Persistent message storage with paginated retrieval
- **Password Protection**: Secure room access with password verification
- **Message Queuing**: Automatic queuing for unstable connections
- **REST + WebSocket Hybrid**: Combined architecture for optimal performance
- **Docker Support**: Fully containerized with Docker Compose for easy deployment

## 🛠️ Tech Stack

### Frontend (`/front-chat`)
- **React 19.1.1** - Modern UI framework
- **Vite 7.1.7** - Lightning-fast build tool
- **Tailwind CSS 4.1.17** - Utility-first styling
- **React Router DOM 7.9.5** - Client-side routing
- **STOMP.js 7.2.1** - WebSocket/STOMP protocol
- **SockJS Client** - WebSocket fallback support
- **React Toastify 11.0.5** - User notifications

### Backend (`/chat-app-backend`)
- **Spring Boot 3.4.3** - Application framework
- **Spring WebSocket** - WebSocket support with STOMP
- **MongoDB** - NoSQL database for messages and rooms
- **SpringDoc OpenAPI 3.1** - Swagger UI documentation
- **Lombok** - Reduce boilerplate code
- **Maven** - Dependency management

### Infrastructure
- **Docker & Docker Compose** - Containerization
- **MongoDB 5.0** - Database container
- **Nginx** - Frontend web server (in container)

## 📋 Prerequisites

- **Docker & Docker Compose** (recommended for quick start)
- **OR** for manual setup:
  - Java 21
  - Node.js 16+
  - Maven 3.6.3+
  - MongoDB instance

## 🚀 Quick Start with Docker

The easiest way to run the entire application stack:

```bash
# Clone the repository
git clone https://github.com/watterbottlee/ChatApplication
cd chat-app

# Start all services with Docker Compose
docker-compose up -d

# View logs
docker-compose logs -f
```

**Services will be available at:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui.html
- MongoDB: localhost:27018

```bash
# Stop all services
docker-compose down

# Stop and remove volumes (clears database)
docker-compose down -v
```

## 🔧 Manual Installation

### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd chat-app-backend
   ```

2. **Configure MongoDB** in `src/main/resources/application.properties`
   ```properties
   spring.data.mongodb.uri=mongodb://localhost:27017/chatapp
   ```

3. **Build and run**
   ```bash
   ./mvnw clean install
   ./mvnw spring-boot:run
   ```

The backend will start on `http://localhost:8080`

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd front-chat
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure backend URL** (if needed) in `src/services/roomService.js`:
   ```javascript
   const BASE_URL = "http://localhost:8080/";
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

The frontend will be available at `http://localhost:5173`

## 📁 Project Structure

```
chat-app/
├── chat-app-backend/                 # Spring Boot Backend
│   ├── src/main/java/com/substring/chat/
│   │   ├── ChatAppBackendApplication.java
│   │   ├── config/
│   │   │   ├── AppConstants.java     # Application constants
│   │   │   ├── CorsConfig.java       # CORS configuration
│   │   │   └── WebSocketConfig.java  # WebSocket setup
│   │   ├── controllers/
│   │   │   ├── ChatController.java   # WebSocket message handling
│   │   │   └── RoomController.java   # REST API for rooms
│   │   ├── entities/
│   │   │   ├── Message.java          # Message entity
│   │   │   └── Room.java             # Room entity
│   │   ├── payloads/
│   │   │   ├── ApiResponse.java      # API response wrapper
│   │   │   ├── MessageRequest.java   # Message DTO
│   │   │   └── RoomRequest.java      # Room DTO
│   │   └── repositories/
│   │       └── RoomRepository.java   # Data access layer
│   ├── src/main/resources/
│   │   └── application.properties
│   ├── Dockerfile
│   └── pom.xml
│
├── front-chat/                       # React Frontend
│   ├── src/
│   │   ├── assets/                   # Images and static files
│   │   ├── components/
│   │   │   └── chatarea.jsx          # Chat interface component
│   │   ├── Forms/
│   │   │   ├── nameform.jsx          # User name form
│   │   │   └── roomform.jsx          # Room creation/join form
│   │   ├── Pages/
│   │   │   ├── chatpage.jsx          # Main chat page
│   │   │   └── homepage.jsx          # Landing page
│   │   ├── services/
│   │   │   ├── roomService.js        # REST API calls
│   │   │   └── socket.js             # WebSocket connection
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── Dockerfile
│   ├── package.json
│   └── vite.config.js
│
├── docker-compose.yml                # Docker orchestration
└── README.md                         # This file
```

## 📡 API Documentation

### REST Endpoints

#### Create Room
```http
POST /api/v1/rooms/create-room
Content-Type: application/json

{
  "roomId": "gaming-room",
  "password": "secret123"
}

Response: {
  "success": true,
  "message": "Room created successfully"
}
```

#### Join Room
```http
POST /api/v1/rooms/join-room
Content-Type: application/json

{
  "roomId": "gaming-room",
  "password": "secret123"
}

Response: {
  "success": true,
  "message": "Access granted"
}
```

#### Get Message History
```http
GET /api/v1/rooms/{roomId}/messages?page=0&size=20

Query Parameters:
  - page: Page number (default: 0)
  - size: Messages per page (default: 20)

Response: {
  "content": [...messages],
  "totalPages": 5,
  "totalElements": 100
}
```

### WebSocket Communication

**Connection Endpoint:**
```
ws://localhost:8080/ws
```

**Subscribe to Room Messages:**
```javascript
stompClient.subscribe(`/topic/room/${roomId}`, callback);
```

**Send Message to Room:**
```javascript
stompClient.send(`/app/chat/${roomId}`, {}, JSON.stringify({
  content: "Hello!",
  sender: "username",
  roomId: "gaming-room"
}));
```

**Message Format:**
```javascript
{
  content: "message content",
  sender: "username",
  roomId: "room-id",
  timestamp: "2024-01-01T12:00:00Z"
}
```

## 🎯 Usage Guide

### Creating a Chat Room

1. Navigate to the home page
2. Click **"Create Room"**
3. Enter a unique **Room ID** (e.g., "gaming-lounge")
4. Set a **password** for security
5. Share the Room ID and password with participants

### Joining a Room

1. Enter the **Room ID** and **password**
2. Provide your **display name**
3. Click **"Join Room"**
4. Start chatting in real-time!

### Example with cURL

```bash
# Create a room
curl -X POST http://localhost:8080/api/v1/rooms/create-room \
  -H "Content-Type: application/json" \
  -d '{"roomId":"study-group","password":"learn123"}'

# Join the room
curl -X POST http://localhost:8080/api/v1/rooms/join-room \
  -H "Content-Type: application/json" \
  -d '{"roomId":"study-group","password":"learn123"}'

# Fetch message history
curl http://localhost:8080/api/v1/rooms/study-group/messages?page=0&size=20
```

## 🐳 Docker Configuration

### Services

The `docker-compose.yml` defines three services:

1. **MongoDB (`mongo`)**
   - Image: `mongo:5.0`
   - Port: `27018:27017`
   - Persistent volume for data

2. **Spring Boot Backend (`boot-app`)**
   - Image: `onekanishk/chatback`
   - Port: `8080:8080`
   - Connected to MongoDB

3. **React Frontend (`react-service`)**
   - Image: `onekanishk/chatfront`
   - Port: `5173:80`
   - Served via Nginx

### Docker Commands

```bash
# Build and start all services
docker-compose up --build

# Start in detached mode
docker-compose up -d

# View logs
docker-compose logs -f [service-name]

# Stop services
docker-compose stop

# Remove containers and networks
docker-compose down

# Remove everything including volumes
docker-compose down -v

# Rebuild specific service
docker-compose up --build [service-name]
```

## 🔒 Security Notes

- This is an educational project - **not production-ready**
- No JWT authentication implemented
- Passwords are stored in plaintext (for learning purposes)
- CORS is configured for development
- For production, implement proper authentication and security measures

## 🚀 Available Scripts

### Backend
```bash
./mvnw clean install    # Build project
./mvnw spring-boot:run  # Run application
./mvnw test            # Run tests
```

### Frontend
```bash
npm install            # Install dependencies
npm run dev           # Start development server
npm run build         # Build for production
npm run preview       # Preview production build
npm run lint          # Run ESLint
```

## 🤝 Contributing

Contributions are welcome! This project is meant to be a learning resource, so improvements in documentation, code clarity, and new features are appreciated.

**How to contribute:**

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

**Areas for contribution:**
- UI/UX enhancements
- Additional features (file sharing, emojis, etc.)
- Better error handling
- Unit and integration tests
- Documentation improvements

## 🐛 Troubleshooting

### Backend Issues

**MongoDB Connection Failed:**
```bash
# Check if MongoDB is running
docker ps | grep mongo

# Check MongoDB logs
docker logs mongodb
```

**Port 8080 Already in Use:**
```bash
# Find process using port 8080
lsof -i :8080
# Kill the process or change port in application.properties
```

### Frontend Issues

**WebSocket Connection Failed:**
- Ensure backend is running on port 8080
- Check CORS configuration in backend
- Verify `BASE_URL` in `roomService.js`

**Build Errors:**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

## 📚 Learning Resources

- [Spring WebSocket Documentation](https://docs.spring.io/spring-framework/docs/current/reference/html/web.html#websocket)
- [STOMP Protocol](https://stomp.github.io/)
- [React Documentation](https://react.dev/)
- [MongoDB Documentation](https://docs.mongodb.com/)

## 📄 License

This project is open source and available for educational purposes.

## 👥 Author

**Kanishk Ranjan Barman**
- GitHub: [@watterbottlee](https://github.com/watterbottlee)
- Email: kaniskaranjanbarman@gmail.com

## 🙏 Acknowledgments

- Spring Boot team for excellent WebSocket support
- React team for the amazing frontend library
- STOMP.js for WebSocket implementation
- Tailwind CSS for modern styling
- MongoDB for flexible data storage
- The open-source community for inspiration

## 📞 Support

For support, questions, or feedback:
- Open an issue in the repository
- Email: kaniskaranjanbarman@gmail.com

---

⭐️ **If you found this project helpful, please consider giving it a star!**

*This project is designed for learning WebSocket technology. Fork it, experiment with it, and make it your own!*
