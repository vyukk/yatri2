// TransportTracker.jsx
import { useEffect, useState } from "react";
import L from "leaflet";

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});
const meerutLocations = {
  cityCenter: { lat: 28.9845, lng: 77.7064 },
  university: { lat: 28.9872, lng: 77.7008 },
  mall: { lat: 28.9810, lng: 77.7123 },
  meerutStation: { lat: 28.9754, lng: 77.7060 },
  hospital: { lat: 28.9828, lng: 77.7175 },
};

export default function TransportTracker({ onLogout, onNavigate, trackingData, availableBuses }) {
  const [vehicles, setVehicles] = useState([]);
  const [highlightedBus, setHighlightedBus] = useState(null);
  const [isMapLoading, setIsMapLoading] = useState(true);
  const [mapError, setMapError] = useState(null);

  useEffect(() => {
    // Small delay to ensure DOM is ready
    const timer = setTimeout(() => {
      try { 
        setIsMapLoading(true);
        setMapError(null);
        
        // Reset container if hot-reloaded
        const mapContainer = L.DomUtil.get("map");
        if (mapContainer != null) {
          mapContainer._leaflet_id = null;
        }

      // Initialize map centered on Meerut City
      const map = L.map("map", {
        center: [28.9845, 77.7064], // Meerut City coordinates
        zoom: 15,
        zoomControl: true
      });

      // Add tile layer with better styling
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
    }).addTo(map);

      // Add City Center marker
      const cityIcon = L.divIcon({
        className: 'custom-university-icon',
        html: `<div style="
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          font-weight: bold;
          border: 3px solid white;
          box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        ">🏙️</div>`,
        iconSize: [40, 40],
        iconAnchor: [20, 20]
      });

      L.marker([meerutLocations.cityCenter.lat, meerutLocations.cityCenter.lng], { icon: cityIcon })
        .addTo(map)
        .bindPopup(`
          <div style="min-width: 200px; text-align: center;">
            <h3 style="margin: 0 0 8px 0; color: #1F2937;">🏙️ City Center</h3>
            <p style="margin: 0 0 4px 0; color: #6B7280;">Meerut, Uttar Pradesh</p>
            <p style="margin: 0; color: #6B7280;">📍 Main Hub</p>
          </div>
        `);

      // Use available buses from driver routes or default vehicles with Meerut locations
      const initialVehicles = availableBuses.length > 0 
        ? availableBuses.map((bus, index) => ({
            id: bus.id,
            lat: meerutLocations.cityCenter.lat + (Math.random() - 0.5) * 0.005,
            lng: meerutLocations.cityCenter.lng + (Math.random() - 0.5) * 0.005,
            route: bus.route,
            status: bus.status,
            capacity: bus.capacity
          }))
        : [
            { id: "Bus-101", lat: meerutLocations.cityCenter.lat, lng: meerutLocations.cityCenter.lng, route: "City Center → Station" },
            { id: "Bus-102", lat: meerutLocations.cityCenter.lat + 0.001, lng: meerutLocations.cityCenter.lng + 0.001, route: "City Center → Mall" },
            { id: "Bus-103", lat: meerutLocations.university.lat, lng: meerutLocations.university.lng, route: "University → Airport" },
            { id: "Bus-104", lat: meerutLocations.mall.lat, lng: meerutLocations.mall.lng, route: "Mall → Hospital" },
            { id: "Bus-105", lat: meerutLocations.meerutStation.lat, lng: meerutLocations.meerutStation.lng, route: "Station → University" },
            { id: "Bus-106", lat: meerutLocations.hospital.lat, lng: meerutLocations.hospital.lng, route: "Hospital → City Center" },
          ];

    // Store markers in a Map (so we can update them later)
    const markers = new Map();

      initialVehicles.forEach((vehicle) => {
        // Check if this is the bus being tracked
        const isTracked = trackingData && trackingData.busId === vehicle.id;

        // Create custom bus icon with different styling for tracked bus
        const busIcon = L.divIcon({
          className: 'custom-bus-icon',
          html: `<div style="
            background: ${isTracked ? '#94ef44ff' : '#3B82F6'};
            color: white;
            border-radius: 8px;
            width: ${isTracked ? '50px' : '40px'};
            height: ${isTracked ? '30px' : '24px'};
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: ${isTracked ? '18px' : '14px'};
            font-weight: bold;
            border: 3px solid ${isTracked ? '#FEF2F2' : 'white'};
            box-shadow: 0 4px 12px rgba(0,0,0,0.4);
            animation: ${isTracked ? 'pulse 2s infinite' : 'none'};
            position: relative;
          ">
            <span style="font-size: ${isTracked ? '16px' : '12px'};">🚌</span>
            <div style="
              position: absolute;
              bottom: -8px;
              left: 50%;
              transform: translateX(-50%);
              background: ${isTracked ? '#a8ef44ff' : '#3B82F6'};
              color: white;
              padding: 2px 6px;
              border-radius: 4px;
              font-size: 10px;
              font-weight: bold;
              white-space: nowrap;
              border: 1px solid white;
            ">${vehicle.id}</div>
          </div>`,
          iconSize: isTracked ? [50, 40] : [40, 32],
          iconAnchor: isTracked ? [25, 20] : [20, 16]
        });

        const marker = L.marker([vehicle.lat, vehicle.lng], { icon: busIcon }).addTo(map);
        
        // Enhanced popup for tracked bus
        const popupContent = `
          <div style="min-width: 220px; text-align: center;">
            <div style="margin-bottom: 12px;">
              <span style="font-size: 24px;">🚌</span>
              <h3 style="margin: 8px 0; color: #1F2937; font-size: 18px;">
                ${vehicle.id} ${isTracked ? '🎯' : ''}
              </h3>
            </div>
            <div style="text-align: left; margin-bottom: 12px;">
              <p style="margin: 4px 0; color: #6B7280;"><strong>Route:</strong> ${vehicle.route}</p>
              <p style="margin: 4px 0; color: #6B7280;"><strong>Status:</strong> <span style="color: #10B981;">Online</span></p>
              <p style="margin: 4px 0; color: #6B7280;"><strong>Last Update:</strong> Just now</p>
              ${vehicle.capacity ? `<p style="margin: 4px 0; color: #6B7280;"><strong>Capacity:</strong> ${vehicle.capacity}</p>` : ''}
            </div>
            ${isTracked ? 
              '<p style="margin: 8px 0; color: #44ef77ff; font-weight: bold; background: #FEF2F2; padding: 8px; border-radius: 4px;">📍 You are tracking this bus</p>' : 
              `<button onclick="window.trackBus('${vehicle.id}')" style="
                background: #3B82F6;
                color: white;
                border: none;
                padding: 8px 16px;
                border-radius: 6px;
                font-weight: bold;
                cursor: pointer;
                width: 100%;
                margin-top: 8px;
              ">Track This Bus</button>`
            }
          </div>
        `;

        marker.bindPopup(popupContent);
        markers.set(vehicle.id, marker);

        // If this is the tracked bus, open its popup and center the map
        if (isTracked) {
          marker.openPopup();
          map.setView([vehicle.lat, vehicle.lng], 16);
          setHighlightedBus(vehicle.id);
        }
    });

    // Put vehicles into React state for sidebar rendering
    setVehicles(initialVehicles);

      // Simulate realistic movement around Meerut City area
    const interval = setInterval(() => {
      setVehicles((prev) =>
        prev.map((vehicle) => {
            // Create circular movement pattern around City Center
            const centerLat = meerutLocations.cityCenter.lat;
            const centerLng = meerutLocations.cityCenter.lng;
            const radius = 0.003; // Small radius around city center
            
            // Calculate current angle from center
            const currentAngle = Math.atan2(vehicle.lng - centerLng, vehicle.lat - centerLat);
            const newAngle = currentAngle + (Math.random() - 0.5) * 0.3; // Small angle change
            
            const newLat = centerLat + radius * Math.cos(newAngle) + (Math.random() - 0.5) * 0.0005;
            const newLng = centerLng + radius * Math.sin(newAngle) + (Math.random() - 0.5) * 0.0005;

          // update marker position
          const marker = markers.get(vehicle.id);
          if (marker) marker.setLatLng([newLat, newLng]);

          return { ...vehicle, lat: newLat, lng: newLng };
        })
      );
      }, 2000); // Faster updates for smoother movement

        // Store map reference for cleanup
        window.yatriMap = map;
        window.yatriMarkers = markers;
        
        // Global function to track a bus
        window.trackBus = (busId) => {
          const busData = initialVehicles.find(v => v.id === busId);
          if (busData) {
            // Navigate to tracker with the specific bus to track
            onNavigate("tracker", { busId, busData });
          }
        };

        setIsMapLoading(false);

      // Update markers when tracking data changes
      if (trackingData && trackingData.busId) {
        // Clear all existing markers
        markers.forEach(marker => map.removeLayer(marker));
        markers.clear();
        
        // Recreate all markers with updated tracking status
        initialVehicles.forEach((vehicle) => {
          const isTracked = trackingData.busId === vehicle.id;
          
          const busIcon = L.divIcon({
            className: 'custom-bus-icon',
            html: `<div style="
              background: ${isTracked ? '#7def44ff' : '#3B82F6'};
              color: white;
              border-radius: 8px;
              width: ${isTracked ? '50px' : '40px'};
              height: ${isTracked ? '30px' : '24px'};
              display: flex;
              align-items: center;
              justify-content: center;
              font-size: ${isTracked ? '18px' : '14px'};
              font-weight: bold;
              border: 3px solid ${isTracked ? '#FEF2F2' : 'white'};
              box-shadow: 0 4px 12px rgba(0,0,0,0.4);
              animation: ${isTracked ? 'pulse 2s infinite' : 'none'};
              position: relative;
            ">
              <span style="font-size: ${isTracked ? '16px' : '12px'};">🚌</span>
              <div style="
                position: absolute;
                bottom: -8px;
                left: 50%;
                transform: translateX(-50%);
                background: ${isTracked ? '#61ef44ff' : '#3B82F6'};
                color: white;
                padding: 2px 6px;
                border-radius: 4px;
                font-size: 10px;
                font-weight: bold;
                white-space: nowrap;
                border: 1px solid white;
              ">${vehicle.id}</div>
            </div>`,
            iconSize: isTracked ? [50, 40] : [40, 32],
            iconAnchor: isTracked ? [25, 20] : [20, 16]
          });

          const marker = L.marker([vehicle.lat, vehicle.lng], { icon: busIcon }).addTo(map);
          
          const popupContent = `
            <div style="min-width: 220px; text-align: center;">
              <div style="margin-bottom: 12px;">
                <span style="font-size: 24px;">🚌</span>
                <h3 style="margin: 8px 0; color: #1F2937; font-size: 18px;">
                  ${vehicle.id} ${isTracked ? '🎯' : ''}
                </h3>
              </div>
              <div style="text-align: left; margin-bottom: 12px;">
                <p style="margin: 4px 0; color: #6B7280;"><strong>Route:</strong> ${vehicle.route}</p>
                <p style="margin: 4px 0; color: #6B7280;"><strong>Status:</strong> <span style="color: #10B981;">Online</span></p>
                <p style="margin: 4px 0; color: #6B7280;"><strong>Last Update:</strong> Just now</p>
                ${vehicle.capacity ? `<p style="margin: 4px 0; color: #6B7280;"><strong>Capacity:</strong> ${vehicle.capacity}</p>` : ''}
              </div>
              ${isTracked ? 
                '<p style="margin: 8px 0; color: #83ef44ff; font-weight: bold; background: #FEF2F2; padding: 8px; border-radius: 4px;">📍 You are tracking this bus</p>' : 
                `<button onclick="window.trackBus('${vehicle.id}')" style="
                  background: #3B82F6;
                  color: white;
                  border: none;
                  padding: 8px 16px;
                  border-radius: 6px;
                  font-weight: bold;
                  cursor: pointer;
                  width: 100%;
                  margin-top: 8px;
                ">Track This Bus</button>`
              }
            </div>
          `;

          marker.bindPopup(popupContent);
          markers.set(vehicle.id, marker);

          if (isTracked) {
            marker.openPopup();
            map.setView([vehicle.lat, vehicle.lng], 16);
            setHighlightedBus(vehicle.id);
          }
        });
      }

        // Cleanup
        return () => {
          clearInterval(interval);
          if (window.yatriMap) {
            window.yatriMap.remove();
          }
        };
      } catch (error) {
        setMapError("Failed to load map. Please refresh the page.");
        setIsMapLoading(false);
      }
    }, 100);

    return () => clearTimeout(timer);
  }, [trackingData, availableBuses]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">T</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Transport Tracker</h1>
                <p className="text-sm text-gray-500">Real-time vehicle monitoring system</p>
                <p className="text-xs text-blue-500">📍 Meerut City</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                <span className="text-sm font-medium">Live Tracking</span>
              </div>
              <button
                onClick={() => onNavigate("passenger")}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors"
              >
                👤 Passenger View
              </button>
              <button
                onClick={() => onNavigate("driver")}
                className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors"
              >
                🚌 Driver View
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

      <div className="flex h-[calc(100vh-80px)]">
        {/* Sidebar */}
        <div className="w-80 bg-white shadow-lg p-6 overflow-y-auto">
          <h2 className="text-lg font-bold mb-6 flex items-center">
            <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
              🚌
            </span>
            Active Vehicles
          </h2>
          
          {/* Tracking Status */}
          {trackingData && (
            <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center space-x-2 mb-2">
                <span className="text-2xl">🎯</span>
                <h3 className="font-semibold text-green-800">Tracking Active</h3>
              </div>
              <p className="text-sm text-green-700">
                You are tracking <strong>{trackingData.busId}</strong>
              </p>
              <p className="text-xs text-green-600 mt-1">
                Route: {trackingData.busData?.route}
              </p>
              <button
                onClick={() => onNavigate("tracker", null)}
                className="mt-2 bg-green-600 text-white py-1 px-3 rounded text-sm hover:bg-red-700 transition-colors"
              >
                Stop Tracking
              </button>
            </div>
          )}

          <div className="space-y-4">
            {vehicles.map((vehicle) => {
              const isTracked = trackingData && trackingData.busId === vehicle.id;
              return (
                <div
                  key={vehicle.id}
                  className={`p-4 rounded-lg transition-colors border ${
                    isTracked 
                      ? 'bg-red-50 border-green-200 shadow-md' 
                      : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className={`font-semibold ${isTracked ? 'text-green-900' : 'text-gray-900'}`}>
                          {vehicle.id} {isTracked && '🎯'}
                        </h3>
                        <div className={`w-3 h-3 rounded-full animate-pulse ${
                          isTracked ? 'bg-red-500' : 'bg-green-500'
                        }`}></div>
                      </div>
                      {isTracked && (
                        <div className="mb-2 p-2 bg-gren-50 border border-green-200 rounded text-xs text-green-700">
                          🎯 Currently being tracked
                        </div>
                      )}
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>📍 Lat: {vehicle.lat.toFixed(4)}</p>
                    <p>📍 Lng: {vehicle.lng.toFixed(4)}</p>
                    <p>⏱️ Last Update: Just now</p>
                    {isTracked && (
                      <p className="text-green-600 font-medium">📍 Being tracked</p>
                    )}
                  </div>
                      <div className="mt-3 flex space-x-2">
                        <button 
                          onClick={() => onNavigate("tracker", { busId: vehicle.id, busData: vehicle })}
                          className="flex-1 bg-blue-500 text-white py-1 px-3 rounded text-sm hover:bg-blue-600 transition-colors"
                        >
                          {isTracked ? 'Tracking' : 'Track'}
                        </button>
                        <button className="flex-1 bg-green-500 text-white py-1 px-3 rounded text-sm hover:bg-green-600 transition-colors">
                          Details
                        </button>
                      </div>
                </div>
              );
            })}
          </div>

          {/* System Stats */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h3 className="font-semibold text-blue-900 mb-3">System Status</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-blue-700">Active Vehicles</span>
                <span className="font-semibold text-blue-900">{vehicles.length}</span>
              </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Total Routes</span>
                    <span className="font-semibold text-blue-900">6</span>
                  </div>
              <div className="flex justify-between">
                <span className="text-blue-700">Online Status</span>
                <span className="font-semibold text-green-600">100%</span>
              </div>
            </div>
          </div>
      </div>

            {/* Map */}
            <div className="flex-1 h-full relative">
              {isMapLoading && (
                <div className="absolute inset-0 bg-gray-100 flex items-center justify-center z-10">
                  <div className="text-center">
                    <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 font-medium">Loading Map...</p>
                  </div>
                </div>
              )}
              {mapError && (
                <div className="absolute inset-0 bg-red-50 flex items-center justify-center z-10">
                  <div className="text-center p-6">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <span className="text-red-500 text-2xl">⚠️</span>
                    </div>
                    <p className="text-red-600 font-medium mb-2">Map Error</p>
                    <p className="text-red-500 text-sm">{mapError}</p>
                    <button 
                      onClick={() => window.location.reload()} 
                      className="mt-4 bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                    >
                      Refresh Page
                    </button>
                  </div>
                </div>
              )}
              <div id="map" className="w-full h-full" />
            </div>
      </div>
    </div>
  );
}
