import { useState } from "react";
import LoginPage from "./comp/LoginPage";
import DriverPage from "./comp/DriverPage";
import PassengerPage from "./comp/PassengerPage";
import TransportTracker from "./comp/TransportTracker";

function App() {
  const [currentPage, setCurrentPage] = useState("login");
  const [userType, setUserType] = useState(null);
  const [trackingData, setTrackingData] = useState(null);
  const [driverRoutes, setDriverRoutes] = useState([]);
  const [availableBuses, setAvailableBuses] = useState([]);
  const [demoMode, setDemoMode] = useState(false);

  const handleLogin = (type) => {
    setUserType(type);
    if (type === "Tracker") {
      setCurrentPage("tracker");
    } else {
      setCurrentPage(type.toLowerCase());
    }
    
        // Auto-demo mode for presentation
        if (type === "Passenger" || type === "Driver") {
          setDemoMode(true);
          // Auto-create some demo routes after 2 seconds
          setTimeout(() => {
            const demoRoutes = [
              {
                id: "Bus-101",
                driverId: "Driver-001",
                start: "City Center",
                end: "Meerut Station",
                status: "online",
                startTime: new Date().toLocaleTimeString(),
                passengers: 15,
                capacity: 50
              },
              {
                id: "Bus-102",
                driverId: "Driver-002",
                start: "City Center",
                end: "Meerut Mall",
                status: "online",
                startTime: new Date().toLocaleTimeString(),
                passengers: 8,
                capacity: 50
              },
              {
                id: "Bus-103",
                driverId: "Driver-003",
                start: "University Area",
                end: "Meerut Airport",
                status: "online",
                startTime: new Date().toLocaleTimeString(),
                passengers: 22,
                capacity: 50
              },
              {
                id: "Bus-104",
                driverId: "Driver-004",
                start: "Meerut Mall",
                end: "Hospital",
                status: "online",
                startTime: new Date().toLocaleTimeString(),
                passengers: 5,
                capacity: 50
              },
              {
                id: "Bus-105",
                driverId: "Driver-005",
                start: "Meerut Station",
                end: "University Area",
                status: "online",
                startTime: new Date().toLocaleTimeString(),
                passengers: 18,
                capacity: 50
              },
              {
                id: "Bus-106",
                driverId: "Driver-006",
                start: "Hospital",
                end: "City Center",
                status: "online",
                startTime: new Date().toLocaleTimeString(),
                passengers: 12,
                capacity: 50
              }
            ];
            setDriverRoutes(demoRoutes);
          }, 2000);
        }
  };

  const handleNavigate = (page, data = null) => {
    setCurrentPage(page);
    if (data) {
      setTrackingData(data);
    } else if (data === null && page === "tracker") {
      // Clear tracking data when explicitly passing null
      setTrackingData(null);
    }
  };

  const handleLogout = () => {
    setUserType(null);
    setCurrentPage("login");
  };

  const renderPage = () => {
    switch (currentPage) {
      case "login":
        return <LoginPage onLogin={handleLogin} />;
      case "driver":
        return <DriverPage onLogout={handleLogout} onNavigate={handleNavigate} driverRoutes={driverRoutes} setDriverRoutes={setDriverRoutes} />;
      case "passenger":
        return <PassengerPage onLogout={handleLogout} onNavigate={handleNavigate} availableBuses={availableBuses} setAvailableBuses={setAvailableBuses} driverRoutes={driverRoutes} />;
      case "tracker":
        return <TransportTracker onLogout={handleLogout} onNavigate={handleNavigate} trackingData={trackingData} availableBuses={availableBuses} />;
      default:
        return <LoginPage onLogin={handleLogin} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {currentPage === "login" ? (
        <div className="flex items-center justify-center min-h-screen">
          {renderPage()}
        </div>
      ) : (
        <div className="min-h-screen">
          {renderPage()}
        </div>
      )}
    </div>
  );
}

export default App;

