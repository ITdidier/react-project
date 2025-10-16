import React, { useState } from "react";


const Siginup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignIn = (e) => {
    e.preventDefault();
    // Replace this with actual authentication logic
    alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <div className="min-h-screen w-full bg-blue-950 flex items-center justify-center px-4">
      <motion.div
        className="bg-blue-900 rounded-3xl shadow-2xl p-10 w-full max-w-md text-gray-100"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-4xl font-bold text-center mb-8 text-yellow-400">
          Sign In
        </h2>

        <form onSubmit={handleSignIn} className="space-y-6">
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-blue-800 border border-blue-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-blue-800 border border-blue-700 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              required
            />
          </div>

          {/* Sign In Button */}
          <motion.button
            type="submit"
            className="w-full bg-yellow-400 text-gray-900 font-semibold py-3 rounded-xl shadow-md hover:bg-yellow-300 transition duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Sign In
          </motion.button>
        </form>

        {/* Extra Links */}
        <p className="text-center text-sm text-gray-300 mt-6">
          Don’t have an account?{" "}
          <a href="/signup" className="text-yellow-400 hover:underline">
            Sign Up
          </a>
        </p>
      </motion.div>
    </div>
  );
};

export default Siginup;
