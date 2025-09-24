# YATRI - Real-Time Vehicle Tracking System MVP

A modern, responsive web application for real-time bus tracking and management system built with React.js and Leaflet maps.

## 🚀 Features

### Core Functionality
- **Real-time Bus Tracking** - Live map with moving bus icons
- **Multi-User Interface** - Separate dashboards for Passengers, Drivers, and Transport Tracker
- **Interactive Map** - Click-to-track buses with visual feedback
- **Route Management** - Drivers can start/stop routes and manage passenger requests
- **Bus Search** - Passengers can search for buses by route
- **Live Updates** - Real-time location updates and status changes

### User Interfaces
1. **Passenger Dashboard**
   - Search buses by route
   - View nearby buses with ETA and capacity
   - Request rides and track specific buses
   - Real-time notifications

2. **Driver Dashboard**
   - Start/stop routes
   - Manage passenger requests
   - View active routes and statistics
   - AI-powered route optimization suggestions

3. **Transport Tracker**
   - Admin view of all active buses
   - Real-time map with bus locations
   - Track individual buses
   - System statistics and monitoring

## 🛠️ Technology Stack

- **Frontend**: React.js 18 with Vite
- **Maps**: Leaflet.js with OpenStreetMap
- **Styling**: Tailwind CSS
- **Icons**: Custom bus icons with animations
- **State Management**: React Hooks (useState, useEffect)

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/vyukk/Yatrians
   cd yatri2
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

## 🎯 Demo Mode

The application includes an automatic demo mode that:
- Creates 6 sample buses with realistic routes
- Populates the map with moving vehicles
- Provides sample data for all user interfaces
- Activates when logging in as Passenger or Driver

## 🗺️ Map Features

- **Interactive Map** centered on Meerut City
- **Custom Bus Icons** with real-time movement
- **Tracking System** - Red highlighting for tracked buses
- **Popup Information** - Detailed bus information on click
- **Responsive Design** - Works on all screen sizes

## 🚌 Bus Routes

The system includes 6 demo routes:
1. **Bus-101**: City Center → Meerut Station
2. **Bus-102**: City Center → Meerut Mall  
3. **Bus-103**: University Area → Meerut Airport
4. **Bus-104**: Meerut Mall → Hospital
5. **Bus-105**: Meerut Station → University Area
6. **Bus-106**: Hospital → City Center

## 🎨 UI/UX Features

- **Modern Design** with gradient backgrounds and smooth animations
- **Loading States** for better user experience
- **Error Handling** with user-friendly messages
- **Responsive Layout** that works on mobile and desktop
- **Visual Feedback** for all user interactions
- **Professional Styling** with Tailwind CSS

## 🔧 Development

### Project Structure
```
src/
├── comp/
│   ├── LoginPage.jsx      # User authentication
│   ├── PassengerPage.jsx  # Passenger dashboard
│   ├── DriverPage.jsx     # Driver dashboard
│   └── TransportTracker.jsx # Map and tracking
├── App.jsx               # Main application logic
├── main.jsx             # Application entry point
└── index.css            # Global styles and animations
```

### Key Components
- **App.jsx**: Global state management and routing
- **TransportTracker.jsx**: Map implementation with Leaflet
- **PassengerPage.jsx**: Bus search and tracking interface
- **DriverPage.jsx**: Route management and passenger requests

## 🚀 Production Deployment

1. **Build for production**
   ```bash
   npm run build
   ```

2. **Preview production build**
   ```bash
   npm run preview
   ```

3. **Deploy to hosting service**
   - Upload `dist/` folder to your hosting provider
   - Configure server for SPA routing if needed

## 📱 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔮 Future Enhancements

- Real GPS integration
- WebSocket for live updates
- User authentication system
- Payment integration
- Mobile app development
- Advanced analytics and reporting

## 📄 License

This project is created for demonstration purposes.

## 🤝 Contributing

This is an MVP demonstration project. For production use, additional features and security measures would be required.

---

**YATRI** - Making public transportation smarter and more accessible! 🚌✨# yatri2
