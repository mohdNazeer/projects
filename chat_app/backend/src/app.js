const express = require("express")
const http = require("http")
const { Server } = require("socket.io")
const app = express()
const server = http.createServer(app)
const io = new Server(server, {
    cors: { origin: "https://chat-app-m6e3.onrender.com" }
})
io.on("connection", (socket) => {
    socket.on("message", (data) => {
            io.emit("message",{
                message:data.message,
                sender:data.sender,
                time:new Date().toLocaleTimeString("en-IN",{
                    hour:"2-digit",
                    minute:"2-digit",
                    hour12:true,
                    timeZone:"Asia/Kolkata"
                })
            })
    })
    socket.on("typing",(data)=>{
        socket.broadcast.emit("typing",{name:data.name})
    })
    socket.on("stop_typing",(data)=>{
        socket.broadcast.emit("stop_typing",{name:data.name})
    })
})
module.exports = server