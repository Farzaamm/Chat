// import React from 'react'
import { useState, useRef, useEffect } from 'react'

export default function Chatroom() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const messagesEndRef = useRef(null);

 useEffect(() => {
  messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
}, [messages]);


  return (
    <div className="flex flex-col justify-center items-center h-screen p-4 bg-purple-100 font-sans font-bold text-6xl text-purple-900">
        <h1>Chatroom</h1>
        <div className="flex flex-col justify-start items-center h-3/4 w-3/4 bg-white border border-gray-300 rounded-lg p-4 overflow-y-auto">
            {messages.length > 0 ? (
                messages.map((msg, index) => (
                    <div className="flex justify-start items-center w-full mb-2">
                        <img src="/path/to/user/avatar.jpg" alt="User Avatar" className="w-10 h-10 rounded-full mr-2" />
                        <div className="bg-purple-500 text-white text-lg px-4 py-2 rounded-lg max-w-3/4 break-words" key={index}>
                            {msg}
                        </div>
                    </div>
                ))
            ) : (
                <p className="text-gray-500 text-lg">No messages yet.</p>
            )}
            <div ref={messagesEndRef} />
        </div>
        <div className="flex justify-center items-center w-3/4 mt-4">
            <input 
                className="border border-gray-300 rounded-lg px-4 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                type="text" placeholder="Type your message..." 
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
