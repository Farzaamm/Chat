
const Login = () => {
  return (
    <div className="main-container flex flex-col justify-center items-center h-screen p-4 bg-white font-sans font-bold text-4xl text-purple-900 rounded-lg shadow-md m-4">
      <h1>Login</h1>
      <form className="flex flex-col justify-center items-center w-3/4 mt-4">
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
        <p className="mt-4 text-sm text-gray-500">Don't have an account? <a href="#" className="text-blue-900 font-bold hover:underline">Sign up</a></p>
    </div>
  )
}

export default Login