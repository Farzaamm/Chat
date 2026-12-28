// import React from 'react'
import { useState, useRef, useEffect } from 'react'
import Message from './Message'

export default function Chatroom() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

 useEffect(() => {
  messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
}, [messages]);


  return (
    <div className="main-container">
        <h1>Chatroom</h1>
        <div className="messages-container flex flex-col items-start h-3/4 w-3/4 bg-white border border-gray-300 rounded-lg p-4 overflow-y-auto">
            {messages.map((msg, index) => (
                <Message 
                    key={index} 
                    text={msg} 
                    timeStamp={new Date()} />
            ))}
            <div ref={messagesEndRef} />
        </div>
        <div className="flex justify-center items-center w-3/4 mt-4">
            <input 
                className="border border-gray-300 rounded-lg px-4 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                type="text" placeholder="Type your message..." 
                autoFocus
                autoCorrect="on"
                autoCapitalize="sentences"
                spellCheck="true"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                        message !== '' && setMessages((prevMessages) => [...prevMessages, message]);
                        setMessage('');
                    }
                }}
            />
            <button 
                onClick={() => {
                    message !== '' && setMessages((prevMessages) => [...prevMessages, message]);
                    setMessage('');
                }}

                className="ml-4 px-4 py-2 bg-purple-500 text-white text-sm font-bold rounded hover:bg-purple-600 transition duration-300"
            >Send</button>
        </div>
    </div>
  )
}
