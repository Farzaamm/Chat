import { Link } from "react-router-dom"
const Navbar = () => {
  return (
    <div className="flex justify-between items-center px-4 py-2 bg-purple-500 text-white">
      <div>
        <Link to="/" className="text-xl font-bold">
          Chat App
        </Link>
      </div>
      <div className="flex justify-end items-center space-x-4">
        <Link to="/login" className="px-4 py-2 bg-purple-500 text-white text-sm font-bold rounded hover:bg-purple-600 transition duration-300">
          Login
        </Link>
        <Link to="/signup" className="px-4 py-2 bg-purple-500 text-white text-sm font-bold rounded hover:bg-purple-600 transition duration-300">
          Sign Up
        </Link>
        <Link to="/about" className="px-4 py-2 bg-purple-500 text-white text-sm font-bold rounded hover:bg-purple-600 transition duration-300">
          About
        </Link>
      </div>

    </div>
  )
}

export default Navbar
