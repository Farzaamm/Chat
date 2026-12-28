// import React from 'react'

const Message = ({ text, timeStamp }) => {
  return (
    <div className="flex justify-start items-start w-3/4 bg-white">
        <img src="/default-profile-picture.jpg" alt="User Avatar" className="w-10 h-10 rounded-full" />
        <div className="flex flex-col justify-start items-start w-full">
            <div className="bg-purple-500 text-white text-lg px-4 py-2 rounded-lg max-w-3/4 break-words">
                {text}
            </div>
            <div className="text-gray-500 text-xs mt-1 whitespace-nowrap mb-1">
                {new Date(timeStamp).toLocaleTimeString([], { 
                    hour: '2-digit', 
                    minute: '2-digit'
                })}
            </div>
        </div>
    </div>
  )
}

export default Message
