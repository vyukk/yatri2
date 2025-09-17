import { useState } from "react";

export default function LoginPage({ onLogin }) {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
    userType: "passenger"
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simple validation - in real app, this would connect to backend
    if (credentials.username && credentials.password) {
      onLogin(credentials.userType === "passenger" ? "Passenger" : "Driver");
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow-2xl w-96 border border-gray-100">
      {/* Logo/Header */}
      <div className="text-center mb-8">
        <div className="w-20 h-20 gradient-bg rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg">
          <span className="text-white text-3xl font-bold">Y</span>
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">YATRI</h1>
        <p className="text-gray-600 text-sm">Real-Time Vehicle Tracking System</p>
        <p className="text-blue-500 text-xs mt-1">📍 Meerut City</p>
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* User Type Selection */}
        <div className="flex bg-gray-100 rounded-lg p-1">
          <button
            type="button"
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              credentials.userType === "passenger"
                ? "bg-white text-blue-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
            onClick={() => setCredentials(prev => ({ ...prev, userType: "passenger" }))}
          >
            Passenger
          </button>
          <button
            type="button"
            className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
              credentials.userType === "driver"
                ? "bg-white text-green-600 shadow-sm"
                : "text-gray-600 hover:text-gray-800"
            }`}
            onClick={() => setCredentials(prev => ({ ...prev, userType: "driver" }))}
          >
            Driver
          </button>
        </div>

        {/* Username Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Username
          </label>
          <input
            type="text"
            name="username"
            value={credentials.username}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            placeholder="Enter your username"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Phone Number
          </label>
          <input
            type="text"
            name="phoneNumber"
            value={credentials.phoneNumber}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            placeholder="Enter your Phone Number"
            required
          />
        </div>

        {/* Password Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={credentials.password}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
            placeholder="Enter your password"
            required
          />
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className={`w-full py-3 px-4 rounded-lg font-semibold text-white transition-colors ${
            credentials.userType === "passenger"
              ? "bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
              : "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
          } shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all`}
        >
          Login as {credentials.userType === "passenger" ? "Passenger" : "Driver"}
        </button>
      </form>

      {/* Demo Access */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-center text-sm text-gray-500 mb-3">Quick Demo Access</p>
        <div className="grid grid-cols-1 gap-2">
          <button
            onClick={() => onLogin("Passenger")}
            className="bg-blue-100 text-blue-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors"
          >
            Demo Passenger
          </button>
          <button
            onClick={() => onLogin("Driver")}
            className="bg-green-100 text-green-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-green-200 transition-colors"
          >
            Demo Driver
          </button>
          <button
            onClick={() => onLogin("Tracker")}
            className="bg-purple-100 text-purple-700 py-2 px-3 rounded-lg text-sm font-medium hover:bg-purple-200 transition-colors"
          >
            View Transport Tracker
          </button>
        </div>
      </div>

      {/* Features Preview */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <p className="text-xs text-gray-500 text-center">
          ✨ Real-time tracking • 🚌 Smart routes • 📱 Live updates
        </p>
      </div>
    </div>
  );
}
