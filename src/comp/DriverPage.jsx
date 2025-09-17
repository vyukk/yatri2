import { useState, useEffect } from "react";

export default function DriverPage({ onLogout, onNavigate, driverRoutes, setDriverRoutes }) {
  const [route, setRoute] = useState({
    start: "",
    end: "",
    status: "offline" // offline, online, in-transit
  });
  
  const [passengerRequests, setPassengerRequests] = useState([
    { id: 1, name: "John Doe", pickup: "Central Station", destination: "University", time: "2 min", status: "pending" },
    { id: 2, name: "Sarah Wilson", pickup: "Mall Road", destination: "Airport", time: "5 min", status: "pending" },
    { id: 3, name: "Mike Chen", pickup: "Park Street", destination: "Hospital", time: "3 min", status: "accepted" }
  ]);

  const [currentLocation, setCurrentLocation] = useState({ lat: 28.9845, lng: 77.7064 });
  const [isSharingLocation, setIsSharingLocation] = useState(false);

  // Simulate location updates
  useEffect(() => {
    if (isSharingLocation && route.status === "online") {
      const interval = setInterval(() => {
        setCurrentLocation(prev => ({
          lat: prev.lat + (Math.random() - 0.5) * 0.001,
          lng: prev.lng + (Math.random() - 0.5) * 0.001
        }));
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isSharingLocation, route.status]);

  const handleRouteSubmit = () => {
    if (route.start && route.end) {
      // Create a new route entry
      const newRoute = {
        id: `Route-${Date.now()}`,
        driverId: "Driver-001",
        start: route.start,
        end: route.end,
        status: "online",
        startTime: new Date().toLocaleTimeString(),
        passengers: 0,
        capacity: 50
      };
      
      // Add to driver routes
      setDriverRoutes(prev => [...prev, newRoute]);
      
      // Update local state
      setRoute(prev => ({ ...prev, status: "online" }));
      setIsSharingLocation(true);
      
      // Show success message
      alert(`Route started: ${route.start} → ${route.end}`);
    }
  };

  const handleRequestAction = (requestId, action) => {
    setPassengerRequests(prev => 
      prev.map(req => 
        req.id === requestId 
          ? { ...req, status: action }
          : req
      )
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "offline": return "bg-gray-500";
      case "online": return "bg-green-500";
      case "in-transit": return "bg-blue-500";
      default: return "bg-gray-500";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">D</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Driver Dashboard</h1>
                <p className="text-sm text-gray-500">YATRI Real-Time Tracking</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className={`w-3 h-3 rounded-full ${getStatusColor(route.status)}`}></div>
                <span className="text-sm font-medium capitalize">{route.status}</span>
              </div>
              <button
                onClick={() => onNavigate("tracker")}
                className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors"
              >
                🗺️ View Map
              </button>
              <button
                onClick={onLogout}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Route Management */}
          <div className="lg:col-span-2 space-y-6">
            {/* Route Setup */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  🚌
                </span>
                Route Management
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Point
                  </label>
                  <input
                    type="text"
                    value={route.start}
                    onChange={(e) => setRoute(prev => ({ ...prev, start: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., City Center, Meerut Station"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    End Point
                  </label>
                  <input
                    type="text"
                    value={route.end}
                    onChange={(e) => setRoute(prev => ({ ...prev, end: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., City Center, Meerut Mall, Hospital"
                  />
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={handleRouteSubmit}
                  disabled={!route.start || !route.end}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  Start Route
                </button>
                <button
                  onClick={() => {
                    setRoute(prev => ({ ...prev, status: "offline" }));
                    setIsSharingLocation(false);
                  }}
                  className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
                >
                  Stop Route
                </button>
              </div>

              {route.status === "online" && (
                <div className="mt-4 p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse mr-2"></div>
                    <span className="text-green-700 font-medium">Live location sharing active</span>
                  </div>
                  <p className="text-sm text-green-600 mt-1">
                    Current location: {currentLocation.lat.toFixed(4)}, {currentLocation.lng.toFixed(4)}
                  </p>
                </div>
              )}
            </div>

            {/* Passenger Requests */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <span className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                  👥
                </span>
                Passenger Requests
              </h2>
              
              <div className="space-y-3">
                {passengerRequests.map((request) => (
                  <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="font-medium text-gray-900">{request.name}</h3>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            request.status === "pending" ? "bg-yellow-100 text-yellow-800" :
                            request.status === "accepted" ? "bg-green-100 text-green-800" :
                            "bg-red-100 text-red-800"
                          }`}>
                            {request.status}
                          </span>
                        </div>
                        <div className="text-sm text-gray-600 space-y-1">
                          <p>📍 Pickup: {request.pickup}</p>
                          <p>🎯 Destination: {request.destination}</p>
                          <p>⏱️ ETA: {request.time}</p>
                        </div>
                      </div>
                      {request.status === "pending" && (
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleRequestAction(request.id, "accepted")}
                            className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600 transition-colors"
                          >
                            Accept
                          </button>
                          <button
                            onClick={() => handleRequestAction(request.id, "rejected")}
                            className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600 transition-colors"
                          >
                            Reject
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Driver Stats */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Today's Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Trips Completed</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Passengers Served</span>
                  <span className="font-semibold">45</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Earnings</span>
                  <span className="font-semibold text-green-600">₹2,450</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Rating</span>
                  <span className="font-semibold">4.8 ⭐</span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                  📍 Share Location
                </button>
                <button className="w-full bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition-colors">
                  📊 View Analytics
                </button>
                <button className="w-full bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors">
                  🚨 Emergency Alert
                </button>
              </div>
            </div>

            {/* Active Routes */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                🚌 Active Routes
              </h3>
              {driverRoutes.length > 0 ? (
                <div className="space-y-3">
                  {driverRoutes.map((route) => (
                    <div key={route.id} className="p-3 bg-green-50 rounded-lg border border-green-200">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-green-800">{route.start} → {route.end}</p>
                          <p className="text-sm text-green-600">Started: {route.startTime}</p>
                          <p className="text-sm text-green-600">Passengers: {route.passengers}/{route.capacity}</p>
                        </div>
                        <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full text-xs font-medium">
                          {route.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No active routes. Start a route to begin!</p>
              )}
            </div>

            {/* AI Route Optimization */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                🤖 AI Optimization
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Route Suggestion:</strong> Take Highway 1 for 15% faster travel
                  </p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Fuel Efficiency:</strong> Optimal speed: 45-50 km/h
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Traffic Alert:</strong> Light congestion ahead in 2 km
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
