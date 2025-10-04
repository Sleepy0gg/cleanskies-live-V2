import { useState, useEffect } from 'react';
import { loadJson, saveJson } from '../lib/storage';

export default function ApiKeys() {
  const [keys, setKeys] = useState(() => loadJson('cs_live_keys', {}));
  const [showKeys, setShowKeys] = useState({});
  const [status, setStatus] = useState({});

  useEffect(() => {
    saveJson('cs_live_keys', keys);
  }, [keys]);

  const updateKey = (name, value) => {
    setKeys(prev => ({ ...prev, [name]: value }));
    setStatus(prev => ({ ...prev, [name]: 'saved' }));
    setTimeout(() => setStatus(prev => ({ ...prev, [name]: '' })), 2000);
  };

  const toggleShow = (name) => {
    setShowKeys(prev => ({ ...prev, [name]: !prev[name] }));
  };

  const testKey = async (name, key) => {
    if (!key) return;
    
    setStatus(prev => ({ ...prev, [name]: 'testing' }));
    
    try {
      let testUrl = '';
      switch (name) {
        case 'OPENWEATHER':
          testUrl = `https://api.openweathermap.org/data/2.5/weather?lat=40.7128&lon=-74.0060&appid=${key}`;
          break;
        case 'AIRVISUAL':
          testUrl = `https://api.airvisual.com/v2/nearest_city?lat=40.7128&lon=-74.0060&key=${key}`;
          break;
        case 'OPENROUTE':
          testUrl = 'https://api.openrouteservice.org/v2/directions/driving-car/geojson';
          break;
        default:
          throw new Error('Unknown API');
      }

      const response = await fetch(testUrl, {
        method: name === 'OPENROUTE' ? 'POST' : 'GET',
        headers: name === 'OPENROUTE' ? {
          'Authorization': key,
          'Content-Type': 'application/json'
        } : {},
        body: name === 'OPENROUTE' ? JSON.stringify({
          coordinates: [[-74.0060, 40.7128], [-74.0160, 40.7228]]
        }) : undefined
      });

      if (response.ok) {
        setStatus(prev => ({ ...prev, [name]: 'valid' }));
      } else {
        setStatus(prev => ({ ...prev, [name]: 'invalid' }));
      }
    } catch (error) {
      setStatus(prev => ({ ...prev, [name]: 'error' }));
    }
    
    setTimeout(() => setStatus(prev => ({ ...prev, [name]: '' })), 3000);
  };

  const apis = [
    {
      name: 'OPENWEATHER',
      label: 'OpenWeatherMap',
      description: 'Weather data and forecasts',
      placeholder: 'Your OpenWeatherMap API key',
      url: 'https://openweathermap.org/api',
      free: '1,000 calls/day',
      required: true
    },
    {
      name: 'AIRVISUAL',
      label: 'AirVisual (IQAir)',
      description: 'Air quality data and AQI',
      placeholder: 'Your AirVisual API key',
      url: 'https://www.iqair.com/air-pollution-data-api',
      free: '1,000 calls/month',
      required: false
    },
    {
      name: 'OPENROUTE',
      label: 'OpenRouteService',
      description: 'Route planning and navigation',
      placeholder: 'Your OpenRouteService API key',
      url: 'https://openrouteservice.org/dev/#/signup',
      free: '2,500 requests/day',
      required: false
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'valid': return 'text-green-400';
      case 'invalid': return 'text-red-400';
      case 'error': return 'text-red-400';
      case 'testing': return 'text-yellow-400';
      case 'saved': return 'text-blue-400';
      default: return 'text-slate-400';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'valid': return '✓ Valid';
      case 'invalid': return '✗ Invalid';
      case 'error': return '✗ Error';
      case 'testing': return 'Testing...';
      case 'saved': return 'Saved';
      default: return '';
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="card-panel p-6 mb-6">
        <h1 className="text-2xl font-extrabold mb-2">API Keys Management</h1>
        <p className="text-slate-300 mb-4">
          Add your API keys to unlock full features. Keys are stored locally in your browser.
        </p>
        <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-blue-300 mb-2">🔑 How to get API keys:</h3>
          <ol className="text-sm text-blue-200 space-y-1 list-decimal list-inside">
            <li>Visit the API provider's website (links below)</li>
            <li>Sign up for a free account</li>
            <li>Generate an API key</li>
            <li>Paste it here and test</li>
          </ol>
        </div>
      </div>

      <div className="space-y-4">
        {apis.map((api) => (
          <div key={api.name} className="card-panel p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2">
                  {api.label}
                  {api.required && <span className="text-red-400 text-sm">*</span>}
                </h3>
                <p className="text-slate-300 text-sm mb-2">{api.description}</p>
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span>Free tier: {api.free}</span>
                  <a href={api.url} target="_blank" rel="noopener noreferrer" className="text-accent-cyan hover:underline">
                    Get API key →
                  </a>
                </div>
              </div>
              <div className={`text-sm font-medium ${getStatusColor(status[api.name])}`}>
                {getStatusText(status[api.name])}
              </div>
            </div>

            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  type={showKeys[api.name] ? 'text' : 'password'}
                  className="input pr-12"
                  placeholder={api.placeholder}
                  value={keys[api.name] || ''}
                  onChange={(e) => updateKey(api.name, e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200"
                  onClick={() => toggleShow(api.name)}
                >
                  {showKeys[api.name] ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => testKey(api.name, keys[api.name])}
                disabled={!keys[api.name] || status[api.name] === 'testing'}
              >
                Test
              </button>
            </div>

            {keys[api.name] && (
              <div className="mt-3 text-xs text-slate-400">
                Key: {keys[api.name].substring(0, 8)}...{keys[api.name].substring(keys[api.name].length - 4)}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="card-panel p-6 mt-6">
        <h3 className="text-lg font-bold mb-3">🚀 What happens when you add keys:</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="space-y-2">
            <h4 className="font-semibold text-accent-cyan">OpenWeatherMap</h4>
            <ul className="text-slate-300 space-y-1">
              <li>• Real weather data</li>
              <li>• Accurate forecasts</li>
              <li>• Location search</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-accent-cyan">AirVisual</h4>
            <ul className="text-slate-300 space-y-1">
              <li>• Live AQI data</li>
              <li>• Pollutant breakdown</li>
              <li>• Health recommendations</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h4 className="font-semibold text-accent-cyan">OpenRouteService</h4>
            <ul className="text-slate-300 space-y-1">
              <li>• Real route planning</li>
              <li>• Traffic avoidance</li>
              <li>• Multiple transport modes</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="card-panel p-6 mt-6 bg-yellow-500/10 border-yellow-500/20">
        <h3 className="text-lg font-bold mb-2 text-yellow-300">⚠️ Security Note</h3>
        <p className="text-yellow-200 text-sm">
          API keys are stored locally in your browser. They're not sent to our servers. 
          For production apps, consider using environment variables or a backend proxy.
        </p>
      </div>
    </div>
  );
}
