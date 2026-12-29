import { Link } from "react-router-dom";
import Navbar from "./Navbar";
const Login = () => {
  return (
    <div>
      <Navbar />
      <div className="main-container">
        <div className="form-container">
          <h1>Login</h1>
          <form className="flex flex-col justify-center items-center mt-4">
            <input 
              className="border border-gray-300 rounded-lg px-4 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-4"
              type="text" placeholder="Username" />
            <input 
              className="border border-gray-300 rounded-lg px-4 py-2 w-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent mb-4"
              type="password" placeholder="Password" />
          </form>
            <button
              className="px-4 py-2 bg-purple-500 text-white text-sm font-bold rounded hover:bg-purple-600 transition duration-300"
            >
              Login
            </button>
            <hr className="w-full h-0 border-t border-gray-300 mt-4" />
            <div className="flex flex-col justify-center items-center mt-2">
              <p className="mt-4 text-sm text-gray-500">Don't have an account? 
                <Link to="/signup" className="text-purple-500 hover:underline">Sign Up</Link>
              </p>
              
            </div>
        </div>
      </div>
    </div>
  )
}

export default Login