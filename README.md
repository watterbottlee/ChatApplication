# ChatApplication

**ChatApplication** is a real-time chat application developed with a modern full-stack approach. The backend is powered by Spring Boot, while the frontend utilizes React, Vite, and Tailwind CSS, offering users an intuitive interface and high performance. The project enables users to create or join chat rooms and exchange messages in real time.

## Features

- Create and join chat rooms via unique room IDs
- Instant, real-time messaging between users
- Simple user identification for chat participation
- Responsive and modern UI with dark mode support
- Robust navigation and state management using React Context

## Technology Stack

### Backend

- **Spring Boot**: Provides the core REST APIs and application infrastructure.
- **WebSocket (Spring Messaging/Stomp)**: Enables real-time messaging between clients and the server.
- **Maven**: Used for dependency management and build automation.
- **Java**: Main programming language for backend development.
- **MongoDB** (nosql): Used for rapid development and testing. (Can be switched to other relational databases if needed.)

### Frontend

- **React**: Core library for building UI components.
- **Vite**: Blazing-fast frontend build tool and development server.
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development and design consistency.
- **React Router**: Handles client-side routing and navigation.
- **Axios**: Handles HTTP requests to the backend API.
- **react-hot-toast**: Displays notifications and user feedback.
- **SockJS**/**@stomp/stompjs**: Enables WebSocket-based real-time communication.
- **Docker**: Containerizes the frontend for deployment.
- **Nginx**: Serves the built frontend application in production.

### DevOps & Tooling

- **Docker**: Both backend and frontend are dockerized for portability and ease of deployment.
- **nginx**: Used as the web server for the frontend build.
- **GitHub Actions** (recommended): For continuous integration and automated testing (setup not included but compatible).

## Database

- **MongoDB Database :**
  - Used for development and demonstration purposes.
  - Can be easily replaced with other relational databases such as **MySQL**, **PostgreSQL**, or **MariaDB** by updating the Spring Boot configuration.

## Project Structure

- `/chat-app-backend`: Contains the Spring Boot backend source code.
- `/front-chat`: Contains the React frontend source code, configuration, and Dockerfile.

## Getting Started

1. **Clone the repository**  
   `git clone https://github.com/watterbottlee/ChatApplication.git`

2. **Backend Setup**  
   - Navigate to `chat-app-backend`  
   - Run `mvn spring-boot:run`  
   - By default, the backend runs on port 8080 and have to setup the db and connect.

3. **Frontend Setup**  
   - Navigate to `front-chat`  
   - Run `npm install`  
   - Run `npm run dev` for development, or build with `npm run build`.

4. **Docker Deployment**  
   - Both frontend and backend include Dockerfiles for containerization.

## How It Works

- Users can create or join chat rooms using a room ID.
- Real-time messaging is enabled via WebSocket (SockJS + STOMP).
- All chat interactions are managed through a simple, clean React interface.
- The backend handles room management, message persistence (if configured), and user sessions.

---

This project is an ideal demonstration of full-stack development with Spring Boot and React, and it can be extended or adapted for more advanced chat and real-time communication scenarios.
