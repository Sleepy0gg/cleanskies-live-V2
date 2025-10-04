# CleanSkies Live 🌍

A modern, full-featured air quality monitoring web application built with React. Monitor air quality in real-time, plan routes that avoid pollution hotspots, and get personalized health recommendations.

![CleanSkies Live](https://img.shields.io/badge/React-18.3.1-blue) ![Vite](https://img.shields.io/badge/Vite-5.4.8-646CFF) ![Tailwind](https://img.shields.io/badge/Tailwind-3.4.13-38B2AC) ![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

### 🌬️ Air Quality Monitoring
- **Real-time AQI data** from multiple sources
- **Interactive maps** with pollution hotspots
- **Satellite data** from Open-Meteo
- **Ground station data** from OpenAQ
- **Color-coded alerts** for different AQI levels

### 🗺️ Smart Route Planning
- **Real route calculation** with OpenRouteService
- **Pollution avoidance** algorithms
- **Multiple transport modes** (driving, walking, cycling)
- **Visual route visualization** on maps

### 🌤️ Weather Integration
- **Current conditions** from OpenWeatherMap
- **Weather forecasts** and trends
- **Temperature, humidity, wind speed**
- **Location-based weather data**

### 👤 User Experience
- **Personalized profiles** with health conditions
- **Smart notifications** based on air quality
- **Theme system** with 4 beautiful themes
- **Responsive design** for all devices
- **Offline support** with service worker

### 📊 Data Management
- **Export data** to JSON/CSV formats
- **Share reports** with native sharing API
- **API key management** with built-in testing
- **Local storage** for preferences

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/cleanskies-live.git
cd cleanskies-live
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run dev
```

4. **Open your browser**
Navigate to `http://localhost:5173`

## 🔑 API Keys Setup

The app works with mock data by default. To unlock full features:

### 1. OpenWeatherMap (Already Configured ✅)
- **Purpose**: Weather data and geocoding
- **Status**: Pre-configured with working key
- **What it provides**: Current weather, forecasts, location search

### 2. AirVisual API (Optional)
- **Purpose**: Detailed air quality data
- **Get from**: [IQAir AirVisual API](https://www.iqair.com/air-pollution-data-api)
- **Free tier**: 1,000 calls/month
- **What it unlocks**: Enhanced AQI data, health recommendations

### 3. OpenRouteService API (Optional)
- **Purpose**: Real route planning
- **Get from**: [OpenRouteService](https://openrouteservice.org/dev/#/signup)
- **Free tier**: 2,500 requests/day
- **What it unlocks**: Real route calculation, traffic avoidance

### Adding API Keys
1. Go to **Settings** → **Manage API Keys**
2. Click "Get API key" for desired service
3. Sign up and get your key
4. Paste key and click "Test"
5. Features unlock automatically!

## 🏗️ Tech Stack

### Frontend
- **React 18** - UI framework with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **Leaflet** - Interactive maps
- **React Leaflet** - React map components

### APIs & Data
- **OpenWeatherMap** - Weather data
- **AirVisual** - Air quality data
- **OpenRouteService** - Route planning
- **Open-Meteo** - Satellite air quality
- **OpenAQ** - Ground station data

### Features
- **Service Worker** - Offline support
- **LocalStorage** - User preferences
- **Context API** - State management
- **PWA Ready** - Progressive web app

## 📱 Usage Guide

### Home Dashboard
- View current air quality and weather
- Interactive map with pollution data
- Forecast charts and trends
- Export data and share reports

### Route Planner
- Enter origin and destination
- Choose transport mode
- View route with AQI overlay
- Avoid pollution hotspots

### Settings & Profile
- Customize themes and preferences
- Manage API keys
- Set health conditions for alerts
- Configure notification preferences

### Data Export
- Export complete data to JSON
- Export forecast data to CSV
- Share reports via native sharing
- Generate personalized reports

## 🛠️ Development

### Project Structure
```
src/
├── components/          # Reusable UI components
│   ├── layout/         # Navbar, Sidebar, Footer
│   ├── common/         # SearchBox, FilterBar
│   └── home/           # WeatherHeader, WindHumidity
├── features/           # Feature-specific components
│   └── air/            # Air quality components
├── pages/              # Route components
│   ├── Home.jsx        # Main dashboard
│   ├── RoutePlanner.jsx # Route planning
│   ├── Settings.jsx    # User preferences
│   └── ApiKeys.jsx     # API management
├── lib/                # Utilities and API integration
│   ├── realApi.js      # API functions
│   ├── notifications.js # Alert system
│   └── export.js       # Data export
└── assets/             # Icons and static assets
```

### Available Scripts
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Environment Variables
Create a `.env` file for API keys (optional):
```env
VITE_OPENWEATHER_API_KEY=your_openweather_key
VITE_AIRVISUAL_API_KEY=your_airvisual_key
VITE_OPENROUTE_API_KEY=your_openroute_key
```

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
1. Push to GitHub
2. Connect to Vercel
3. Add environment variables
4. Deploy automatically

### Deploy to Netlify
1. Connect GitHub repository
2. Add environment variables
3. Deploy with build command: `npm run build`

### Deploy to GitHub Pages
```bash
npm run build
# Deploy dist/ folder to gh-pages branch
```

## 🔧 Configuration

### Themes
The app includes 4 beautiful themes:
- **Aurora** - Green gradient with aurora effects
- **Space Dust** - Purple with particle effects
- **Storm** - Blue with storm patterns
- **Sunrise** - Orange/pink sunrise gradient

### API Limits
| Service | Free Tier | Paid Plans |
|---------|-----------|------------|
| OpenWeatherMap | 1,000 calls/day | $40/month for 1M calls |
| AirVisual | 1,000 calls/month | $99/month for 10K calls |
| OpenRouteService | 2,500 requests/day | €49/month for 100K requests |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **OpenWeatherMap** for weather data
- **AirVisual (IQAir)** for air quality data
- **OpenRouteService** for routing services
- **Open-Meteo** for satellite air quality data
- **OpenAQ** for ground station data
- **Leaflet** for interactive maps
- **React** and **Vite** communities

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/cleanskies-live/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/cleanskies-live/discussions)
- **Email**: support@cleanskies.live

## 🌟 Star History

[![Star History Chart](https://api.star-history.com/svg?repos=yourusername/cleanskies-live&type=Date)](https://star-history.com/#yourusername/cleanskies-live&Date)

---

**Made with ❤️ for clean air and healthy living**