import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react'
import socket from './socket';

const App = () => {
  const [message,setMessage]=useState("");
  const [messages,setmessages]=useState([]);

  useEffect(()=>{
    socket.on("receiveMessage",(data)=>{
      setmessages((prev)=>[...prev,data]);
    });

    return () =>socket.off("receiveMessage")
  },[]);

  const sendMessage =() =>{
    socket.emit("sendMessage",message);
    setMessage("")
  }
  return (
    <>
    <input value={message}
    onChange={(e)=>setMessage(e.target.value)}
     />
     <button onClick={sendMessage}>Send</button>

     {
      messages.map((message,i)=>(
        <p key={i}>{msg}</p>
      ))
     }
    </>
  )
}

export default App