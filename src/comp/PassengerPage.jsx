import { useState, useEffect } from "react";

export default function PassengerPage({ onLogout, onNavigate, availableBuses, setAvailableBuses, driverRoutes }) {
  const [searchQuery, setSearchQuery] = useState({
    from: "",
    to: ""
  });
  
  const [nearbyBuses, setNearbyBuses] = useState([]);

  const [selectedBus, setSelectedBus] = useState(null);
  const [requestSent, setRequestSent] = useState(false);
  const [trackingBus, setTrackingBus] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, type: "delay", message: "Bus-102 is delayed by 5 minutes", time: "2 min ago" },
    { id: 2, type: "arrival", message: "Bus-101 is approaching your stop", time: "5 min ago" }
  ]);

  const [currentLocation, setCurrentLocation] = useState({ lat: 28.9845, lng: 77.7064 });

  // Load available buses on component mount
  useEffect(() => {
    if (driverRoutes.length > 0) {
      const availableBusesFromRoutes = driverRoutes
        .filter(route => route.status === "online")
        .map(route => ({
          id: route.id,
          route: `${route.start} → ${route.end}`,
          distance: `${(Math.random() * 2 + 0.5).toFixed(1)} km`,
          eta: `${Math.floor(Math.random() * 10 + 2)} min`,
          capacity: `${route.passengers}/${route.capacity}`,
          status: Math.random() > 0.2 ? "on-time" : "delayed",
          driverId: route.driverId,
          startTime: route.startTime
        }));
      setNearbyBuses(availableBusesFromRoutes);
    } else {
      // Show default buses if no driver routes available
      setNearbyBuses([
        { id: "Bus-101", route: "City Center → Meerut Station", distance: "0.5 km", eta: "3 min", capacity: "15/50", status: "on-time" },
        { id: "Bus-102", route: "City Center → Meerut Mall", distance: "1.2 km", eta: "7 min", capacity: "8/50", status: "on-time" },
        { id: "Bus-103", route: "University Area → Meerut Airport", distance: "2.1 km", eta: "12 min", capacity: "22/50", status: "on-time" },
        { id: "Bus-104", route: "Meerut Mall → Hospital", distance: "0.8 km", eta: "5 min", capacity: "5/50", status: "on-time" },
        { id: "Bus-105", route: "Meerut Station → University Area", distance: "1.5 km", eta: "8 min", capacity: "18/50", status: "on-time" },
        { id: "Bus-106", route: "Hospital → City Center", distance: "1.0 km", eta: "6 min", capacity: "12/50", status: "on-time" }
      ]);
    }
  }, [driverRoutes]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setNearbyBuses(prev => 
        prev.map(bus => ({
          ...bus,
          distance: (parseFloat(bus.distance) + (Math.random() - 0.5) * 0.1).toFixed(1) + " km",
          eta: Math.max(1, parseInt(bus.eta) + Math.floor((Math.random() - 0.5) * 2)) + " min"
        }))
      );
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = () => {
    if (searchQuery.from && searchQuery.to) {
      setIsSearching(true);
      
      // Simulate search delay for better UX
      setTimeout(() => {
        // Find matching routes from driver routes
        const matchingRoutes = driverRoutes.filter(route =>
          route.start.toLowerCase().includes(searchQuery.from.toLowerCase()) &&
          route.end.toLowerCase().includes(searchQuery.to.toLowerCase()) &&
          route.status === "online"
        );
      
      // Convert driver routes to bus format for display
      const foundBuses = matchingRoutes.map((route, index) => ({
        id: route.id,
        route: `${route.start} → ${route.end}`,
        distance: `${(Math.random() * 2 + 0.5).toFixed(1)} km`,
        eta: `${Math.floor(Math.random() * 10 + 2)} min`,
        capacity: `${route.passengers}/${route.capacity}`,
        status: Math.random() > 0.2 ? "on-time" : "delayed",
        driverId: route.driverId,
        startTime: route.startTime
      }));
      
      if (foundBuses.length > 0) {
        setNearbyBuses(foundBuses);
        setAvailableBuses(foundBuses);
      } else {
        // Show default buses if no matching routes found
        setNearbyBuses([
          { id: "Bus-101", route: "City Center → Meerut Station", distance: "0.5 km", eta: "3 min", capacity: "15/50", status: "on-time" },
          { id: "Bus-102", route: "City Center → Meerut Mall", distance: "1.2 km", eta: "7 min", capacity: "8/50", status: "on-time" },
          { id: "Bus-103", route: "University Area → Meerut Airport", distance: "2.1 km", eta: "12 min", capacity: "22/50", status: "on-time" },
          { id: "Bus-104", route: "Meerut Mall → Hospital", distance: "0.8 km", eta: "5 min", capacity: "5/50", status: "on-time" },
          { id: "Bus-105", route: "Meerut Station → University Area", distance: "1.5 km", eta: "8 min", capacity: "18/50", status: "on-time" },
          { id: "Bus-106", route: "Hospital → City Center", distance: "1.0 km", eta: "6 min", capacity: "12/50", status: "on-time" }
        ]);
        }
        setIsSearching(false);
      }, 1000);
    }
  };

  const handleRequestRide = (busId) => {
    setRequestSent(true);
    setSelectedBus(busId);
    setTimeout(() => setRequestSent(false), 3000);
  };

  const handleTrackBus = (busId) => {
    setTrackingBus(busId);
    // Find the bus data to pass to tracker
    const busData = nearbyBuses.find(bus => bus.id === busId);
    // Navigate to tracker with the specific bus to track
    onNavigate("tracker", { busId, busData });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "on-time": return "text-green-600 bg-green-100";
      case "delayed": return "text-red-600 bg-red-100";
      case "early": return "text-blue-600 bg-blue-100";
      default: return "text-gray-600 bg-gray-100";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">P</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Passenger Dashboard</h1>
                <p className="text-sm text-gray-500">Find and track your bus in real-time</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => onNavigate("tracker")}
                className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition-colors"
              >
                🗺️ View Live Map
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
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Search Section */}
            <div className="bg-white rounded-xl shadow-lg p-6 card-hover border border-gray-100">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                  🔍
                </span>
                Find Your Bus
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    From
                  </label>
                  <input
                    type="text"
                    value={searchQuery.from}
                    onChange={(e) => setSearchQuery(prev => ({ ...prev, from: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., City Center, Meerut Station"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    To
                  </label>
                  <input
                    type="text"
                    value={searchQuery.to}
                    onChange={(e) => setSearchQuery(prev => ({ ...prev, to: e.target.value }))}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., City Center, Meerut Mall, Hospital"
                  />
                </div>
              </div>

                  <button
                    onClick={handleSearch}
                    disabled={!searchQuery.from || !searchQuery.to || isSearching}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center space-x-2"
                  >
                    {isSearching ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Searching...</span>
                      </>
                    ) : (
                      <span>Search Buses</span>
                    )}
                  </button>
              
              {nearbyBuses.length > 0 && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    Found <strong>{nearbyBuses.length}</strong> bus(es) for your route
                  </p>
                </div>
              )}
            </div>

            {/* Nearby Buses */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                  🚌
                </span>
                Nearby Buses
              </h2>
              
              <div className="space-y-4">
                {nearbyBuses.map((bus) => (
                  <div key={bus.id} className="border border-gray-200 rounded-lg p-4 card-hover bg-white shadow-sm">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{bus.id}</h3>
                        <p className="text-sm text-gray-600">{bus.route}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(bus.status)}`}>
                        {bus.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center">
                        <p className="text-2xl font-bold text-blue-600">{bus.distance}</p>
                        <p className="text-xs text-gray-500">Distance</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-green-600">{bus.eta}</p>
                        <p className="text-xs text-gray-500">ETA</p>
                      </div>
                      <div className="text-center">
                        <p className="text-2xl font-bold text-purple-600">{bus.capacity}</p>
                        <p className="text-xs text-gray-500">Capacity</p>
                      </div>
                    </div>

                    <div className="flex space-x-9 px-80 justify-center width-full ">
                      
                      <button 
                        onClick={() => handleTrackBus(bus.id)}
                        className="bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Track
                      </button>
                      
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Map */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h2 className="text-lg font-semibold mb-4 flex items-center">
                <span className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                  🗺️
                </span>
                Live Map
              </h2>
              <div className="h-64 bg-gray-200 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🗺️</span>
                  </div>
                  <p className="text-gray-600">Interactive map with real-time bus locations</p>
                  <p className="text-sm text-gray-500 mt-2">Click on buses to see details and request rides</p>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            
            {/* Notifications */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                🔔 Notifications
              </h3>
              <div className="space-y-3">
                {notifications.map((notification) => (
                  <div key={notification.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className={`w-2 h-2 rounded-full mt-2 ${
                        notification.type === "delay" ? "bg-red-500" :
                        notification.type === "arrival" ? "bg-green-500" : "bg-blue-500"
                      }`}></div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-800">{notification.message}</p>
                        <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                  📍 Share Location
                </button>
                <button className="w-full bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-colors">
                  🚨 Emergency
                </button>
                <button className="w-full bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 transition-colors">
                  📊 Trip History
                </button>
                <button className="w-full bg-orange-500 text-white py-2 px-4 rounded-lg hover:bg-orange-600 transition-colors">
                  ⭐ Rate Driver
                </button>
              </div>
            </div>

            {/* AI Predictions */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                🤖 AI Insights
              </h3>
              <div className="space-y-3">
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <strong>Best Time:</strong> 7:30 AM for fastest commute
                  </p>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    <strong>Route Suggestion:</strong> Bus-101 is 20% faster today
                  </p>
                </div>
                <div className="p-3 bg-yellow-50 rounded-lg">
                  <p className="text-sm text-yellow-800">
                    <strong>Weather Alert:</strong> Light rain expected, plan extra time
                  </p>
                </div>
              </div>
            </div>

            {/* Trip Summary */}
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold mb-4">Today's Trips</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm">Central → University</p>
                    <p className="text-xs text-gray-500">8:30 AM</p>
                  </div>
                  <span className="text-green-600 font-semibold">₹15</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-sm">University → Mall</p>
                    <p className="text-xs text-gray-500">2:15 PM</p>
                  </div>
                  <span className="text-green-600 font-semibold">₹20</span>
                </div>
                <div className="border-t pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="font-semibold">Total</span>
                    <span className="font-semibold text-green-600">₹35</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
