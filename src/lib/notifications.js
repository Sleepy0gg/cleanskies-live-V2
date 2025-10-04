// Notification system for air quality alerts
import { loadJson, saveJson } from './storage';

class NotificationManager {
  constructor() {
    this.permission = null;
    this.isSupported = 'Notification' in window;
    this.init();
  }

  async init() {
    if (!this.isSupported) return;
    
    this.permission = Notification.permission;
    
    // Request permission if not already granted
    if (this.permission === 'default') {
      this.permission = await Notification.requestPermission();
    }
  }

  async showAlert(title, message, options = {}) {
    if (!this.isSupported || this.permission !== 'granted') {
      console.log('Notification:', title, message);
      return;
    }

    const notification = new Notification(title, {
      body: message,
      icon: '/src/assets/logo.svg',
      badge: '/src/assets/logo.svg',
      tag: 'air-quality-alert',
      requireInteraction: true,
      ...options
    });

    // Auto-close after 10 seconds
    setTimeout(() => notification.close(), 10000);

    return notification;
  }

  async checkAirQualityAlerts(currentAqi, userProfile) {
    const preferences = loadJson('cs_pref_notifications', true);
    if (!preferences) return;

    const sensitivity = userProfile?.sensitivity || 'Medium';
    const conditions = userProfile?.condition || 'None';
    
    // Define thresholds based on sensitivity
    const thresholds = {
      'Low': { warning: 150, alert: 200 },
      'Medium': { warning: 100, alert: 150 },
      'High': { warning: 75, alert: 100 }
    };

    const threshold = thresholds[sensitivity] || thresholds['Medium'];

    if (currentAqi >= threshold.alert) {
      await this.showAlert(
        '🚨 Air Quality Alert',
        `AQI is ${currentAqi} - ${this.getAQICategory(currentAqi)}. Consider limiting outdoor activities.`,
        {
          tag: 'aqi-alert-critical'
        }
      );
    } else if (currentAqi >= threshold.warning) {
      await this.showAlert(
        '⚠️ Air Quality Warning',
        `AQI is ${currentAqi} - ${this.getAQICategory(currentAqi)}. Sensitive groups should take precautions.`,
        {
          tag: 'aqi-warning'
        }
      );
    }

    // Special alerts for specific conditions
    if (conditions !== 'None' && currentAqi >= threshold.warning) {
      const recommendations = this.getHealthRecommendations(conditions, currentAqi);
      await this.showAlert(
        `🏥 Health Alert for ${conditions}`,
        recommendations,
        {
          tag: 'health-alert'
        }
      );
    }
  }

  getAQICategory(aqi) {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Unhealthy for Sensitive Groups';
    if (aqi <= 200) return 'Unhealthy';
    if (aqi <= 300) return 'Very Unhealthy';
    return 'Hazardous';
  }

  getHealthRecommendations(condition, aqi) {
    const recommendations = {
      'Asthma': 'Consider using your inhaler before going outside. Avoid strenuous outdoor activities.',
      'COPD': 'Limit outdoor activities. Use your rescue inhaler if needed.',
      'Heart Disease': 'Avoid outdoor activities. Stay indoors with windows closed.',
      'Allergies': 'Consider taking antihistamines. Avoid outdoor activities during peak hours.'
    };

    return recommendations[condition] || 'Consider limiting outdoor activities and staying indoors.';
  }

  async showRouteAlert(message) {
    await this.showAlert(
      '🗺️ Route Update',
      message,
      {
        tag: 'route-alert'
      }
    );
  }

  async showDataUpdate() {
    await this.showAlert(
      '📊 Data Updated',
      'Air quality data has been refreshed with the latest information.',
      {
        tag: 'data-update'
      }
    );
  }
}

// Create singleton instance
const notificationManager = new NotificationManager();

export default notificationManager;
