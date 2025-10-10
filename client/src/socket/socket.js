// import io from "socket.io-client";
// import React from "react";

// const ENDPOINT = "https://mentorlink-backend-sb6f.onrender.com";

// // var socket;

// // function connectSocket(token) {
// //     socket = io(ENDPOINT, {
// //         query: { auth: token },
// //     });
// //     return socket;
// // }

// // const SocketContext = React.createContext(socket);

// // export default connectSocket;

// export const socket = io(ENDPOINT);

// export const SocketContext = React.createContext();

// socket.js
import { io } from "socket.io-client";
import React from "react";

const ENDPOINT = "https://mentorlink-backend-sb6f.onrender.com";

// Initialize socket
export const socket = io(ENDPOINT, {
  transports: ["websocket", "polling"],
  autoConnect: true,
});

// Create a React context for the socket
export const SocketContext = React.createContext(socket);




