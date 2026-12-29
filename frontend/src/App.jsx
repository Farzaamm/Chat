import { useState } from 'react'
import Chatroom from './components/Chatroom'
import Navbar from './components/Navbar'

import './App.css'

function App() {
  const [authorized, setAuthorized] = useState(false)
  return (
    <>
      <Navbar />
      {!authorized ? (
        <div className="main-container">
          <h1>Chat App</h1>
          <button 
            className="ml-4 px-4 py-2 bg-purple-500 text-white text-sm font-bold rounded hover:bg-purple-600 transition duration-300 absolute right-2 bottom-2"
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
