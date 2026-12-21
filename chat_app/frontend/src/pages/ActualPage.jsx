import { useLocation } from "react-router-dom"
import { useForm } from "react-hook-form"
import { io } from "socket.io-client"
import { useState, useEffect } from "react"
import { useRef } from "react";
import Message from "../components/Message"
import "./ActualPage.css"
const socket = io("https://chat-app-backend-9w75.onrender.com")
const ActualPage = () => {
    const isTypingRef = useRef(false);
    const timerRef = useRef(null);
    const [messages, setMessages] = useState([])
    const [typer, setTyper] = useState("")
    const { state } = useLocation()
    const { register, handleSubmit, formState: { errors }, resetField } = useForm()
    const mainSec = useRef(null)

    const handleChange = () => {
        // pehli keystroke pe hi emit
        if (!isTypingRef.current) {
            isTypingRef.current = true;
            socket.emit("typing", { name: state?.name });
        }

        // har keystroke pe timer reset
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
            isTypingRef.current = false;
            socket.emit("stop_typing", { name: state?.name });
        }, 2000);
    };
    function onSubmit(data) {
        socket.emit("message", {
            message: data.msg,
            sender: state?.name
        })
        resetField("msg")
    }
    useEffect(() => {
        socket.on("message", (data) => setMessages((prev) => [...prev, {
            message: data.message,
            sender: data.sender,
            time: data.time
        }]))
        socket.on("typing", (data) => {
            setTyper(data.name)
        })
        socket.on("stop_typing", () => {
                setTyper("")
        })
    }, [])
    useEffect(()=>{
        if (mainSec.current)
            mainSec.current.scrollTop = mainSec.current.scrollHeight
    },[messages])
    return (
        <div id="actual-container">
            <div id="upper-section" className="flex">
                <div className="flex">
                    <div id="group-dp" className="flex">
                        <p>R</p>
                    </div>
                    <div>
                        <p>Realtime chat app</p>
                        {typer && <p style={{ fontSize: "12px" }}>{typer} is typing...</p>}
                    </div>
                </div>
                <p>{state?.name}</p>
            </div>
            <div id="main-section" className="flex" ref={mainSec}>
                {messages.map((message, index) => {
                    const mine = message.sender === state?.name ? true : false
                    return (
                        <Message message={message} key={index} mine={mine} />
                    )
                })}
            </div>
            <div id="lower-section" className="flex">
                <form id="actual-form" action="" onSubmit={handleSubmit(onSubmit)}>
                    <input
                        id="actual-input"
                        type="text"
                        placeholder="enter a message"
                        {...register("msg", { required: "message is required" })}
                        onChange={handleChange}
                    />
                    <button className="button">Send</button>
                    {errors.msg && <p style={{ color: "red", marginRight: "5px" }}>{errors.msg.message}</p>}
                </form>
            </div>
        </div>
    )
}

export default ActualPage