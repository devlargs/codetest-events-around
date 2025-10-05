import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import WebView from 'react-native-webview';
import {EventItem} from '../services/apiService';

interface EventMapProps {
  event: EventItem;
}

const EventMap: React.FC<EventMapProps> = ({event}) => {
  if (!event.latitude || !event.longitude) {
    return null;
  }

  const mapHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" />
        <style>
          html, body, #map { height: 100%; margin: 0; padding: 0; }
          .leaflet-container { font: inherit; }
        </style>
      </head>
      <body>
        <div id="map"></div>
        <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
        <script>
          var map = L.map('map').setView([${event.latitude}, ${event.longitude}], 15);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors'
          }).addTo(map);
          L.marker([${event.latitude}, ${event.longitude}]).addTo(map);
        </script>
      </body>
    </html>
  `;

  return (
    <View style={styles.container}>
      <WebView
        style={styles.webview}
        source={{html: mapHtml}}
        scrollEnabled={false}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={true}
        scalesPageToFit={false}
      />
      <View style={styles.caption}>
        <Text style={styles.mapText}>Event Location</Text>
        <Text style={styles.coordinates}>
          {event.latitude.toFixed(4)}, {event.longitude.toFixed(4)}
        </Text>
        {event.address && <Text style={styles.address}>{event.address}</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 200,
    marginVertical: 16,
    borderRadius: 12,
    overflow: 'hidden',
  },
  webview: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  caption: {
    padding: 12,
    backgroundColor: '#F9FAFB',
  },
  mapText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 4,
  },
  coordinates: {
    fontSize: 12,
    color: '#6B7280',
    marginBottom: 8,
  },
  address: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
  },
});

export default EventMap;
