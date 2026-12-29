// import React from 'react'
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

const Signup = () => {
  return (
    <div>
        <Navbar />
        <div className="main-container">
            <div className="form-container">
            <h1 className="mt-8">Sign Up</h1>
            <div className="flex flex-col justify-center items-center mt-4">
                <form className="flex flex-col justify-center items-center">
                    <input 
                    className="border border-gray-300 rounded-lg px-4 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-4"
                    type="text" placeholder="Username" />
                    <input 
                    className="border border-gray-300 rounded-lg px-4 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-4"
                    type="password" placeholder="Password" />
                    <input 
                    className="border border-gray-300 rounded-lg px-4 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-4"
                    type="password" placeholder="Confirm Password" />
                </form>
                <button
                    className="px-4 py-2 bg-purple-500 text-white text-sm font-bold rounded hover:bg-purple-600 transition duration-300">
                    Sign Up
                </button> 
            </div>
            <p className="mt-4 text-sm text-gray-500">Already have an account? <Link to="/login" className="text-purple-500 hover:underline">Login</Link></p>
            </div>
        </div>
    </div>
  )
}

export default Signup
