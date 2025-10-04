// Data export utilities
import { loadJson } from './storage';

export function exportToJSON(data, filename = 'air-quality-data.json') {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportToCSV(data, filename = 'air-quality-data.csv') {
  if (!data || !Array.isArray(data)) return;
  
  const headers = Object.keys(data[0] || {});
  const csvContent = [
    headers.join(','),
    ...data.map(row => headers.map(header => `"${row[header] || ''}"`).join(','))
  ].join('\n');
  
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function generateReport(current, forecast, mapData) {
  const timestamp = new Date().toISOString();
  const userProfile = loadJson('cs_live_profile', {});
  
  return {
    generatedAt: timestamp,
    userProfile: {
      name: userProfile.name || 'Anonymous',
      sensitivity: userProfile.sensitivity || 'Medium',
      conditions: userProfile.condition || 'None'
    },
    currentConditions: current ? {
      location: current.location,
      airQuality: current.airQuality,
      weather: current.weather,
      satellite: current.satellite
    } : null,
    forecast: forecast || [],
    mapData: mapData || [],
    summary: {
      currentAQI: current?.airQuality?.aqi || 'N/A',
      aqiCategory: getAQICategory(current?.airQuality?.aqi),
      temperature: current?.weather?.temperature || 'N/A',
      humidity: current?.weather?.humidity || 'N/A',
      windSpeed: current?.weather?.windSpeed || 'N/A'
    }
  };
}

export function getAQICategory(aqi) {
  if (!aqi) return 'Unknown';
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very Unhealthy';
  return 'Hazardous';
}

export function shareData(data) {
  if (navigator.share) {
    const report = generateReport(data.current, data.forecast, data.mapData);
    const text = `Air Quality Report - AQI: ${report.summary.currentAQI} (${report.summary.aqiCategory})\nLocation: ${report.currentConditions?.location?.city || 'Unknown'}\nGenerated: ${new Date(report.generatedAt).toLocaleString()}`;
    
    return navigator.share({
      title: 'CleanSkies Air Quality Report',
      text: text,
      url: window.location.href
    });
  } else {
    // Fallback: copy to clipboard
    const report = generateReport(data.current, data.forecast, data.mapData);
    const text = `Air Quality Report\nAQI: ${report.summary.currentAQI} (${report.summary.aqiCategory})\nLocation: ${report.currentConditions?.location?.city || 'Unknown'}\nTemperature: ${report.summary.temperature}°C\nHumidity: ${report.summary.humidity}%\nWind: ${report.summary.windSpeed} km/h\n\nGenerated: ${new Date(report.generatedAt).toLocaleString()}`;
    
    return navigator.clipboard.writeText(text).then(() => {
      alert('Report copied to clipboard!');
    });
  }
}
