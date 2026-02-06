import express from 'express'
import http from "http"
import {Server} from 'socket.io'

const app = express();

const server = http.createServer(app);

const io = new Server(server,{
    cors:{
        origin:"http://localhost:5173",
        methods:["GET","POST"],
        credentials:true
    }
});

io.on("connection",(socket)=>{
    console.log("User connected: ",socket.id);

    socket.on("sendMessage",(data)=>{
        console.log(data);
        io.emit("receiveMessage",data) // send to all users
    });

    socket.on("disconnect",()=>{
        console.log("user disconnected");
    })
})

server.listen(5000,()=>{
    console.log("server runing on port 5000");
})