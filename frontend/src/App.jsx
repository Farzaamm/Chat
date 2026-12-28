import { useState } from 'react'
import Chatroom from './components/Chatroom'
import Login from './components/login'

import './App.css'

function App() {
  const [authorized, setAuthorized] = useState(false)
  return (
    <>
      {!authorized ? (
        <div className="flex flex-col justify-center items-center h-screen p-4 bg-purple-100 font-sans font-bold text-6xl text-purple-900">
          <h1>Chat App</h1>
          <Login />
          <button 
            className="ml-4 px-4 py-2 bg-purple-500 text-white text-sm font-bold rounded hover:bg-purple-600 transition duration-300"
            onClick={() => setAuthorized(true)}
          >Enter</button>
        </div>
      ) : (
        <Chatroom />
      )}
    </>
  )
}

export default App
