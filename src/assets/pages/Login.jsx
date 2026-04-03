function Login() {
  return (
    <div className="mt-2 flex items-center justify-center bg-gray-100">
      
      <div className="bg-white p-8 rounded-2xl shadow-lg w-[350px]">
        
        <h2 className="text-2xl font-bold text-center mb-6">
          Login
        </h2>

        <form className="flex flex-col gap-4">
          
          {/* Email */}
          <input
            type="email"
            placeholder="Enter email"
            className="border p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Enter password"
            className="border p-2 rounded-md outline-none focus:ring-2 focus:ring-blue-400"
          />

          {/* Button */}
          <button className="bg-blue-500 text-white py-2 rounded-md hover:bg-blue-600 transition">
            Login
          </button>

        </form>

        {/* Extra Links */}
        <p className="text-sm text-center mt-4">
          Don't have an account? 
          <span className="text-blue-500 cursor-pointer ml-1">
            Sign Up
          </span>
        </p>

      </div>

    </div>
  );
}

export default Login;