// app/components/InteractiveMap.tsx

'use client';

import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import statesData from '../public/india-geojson.json'; // Your GeoJSON file
import { LatLngExpression, Layer, LeafletMouseEvent } from 'leaflet';

// Define the structure of the data you'll pass into this component
interface StateSentiment {
  state: string;
  sentiment: number;
}

// Define the component's props
interface InteractiveMapProps {
  sentimentData: StateSentiment[];
}

export default function InteractiveMap({ sentimentData }: InteractiveMapProps) {
  const position: LatLngExpression = [22.5937, 78.9629]; // Centered on India

  // Determines the color of a state based on its sentiment score
  const getColor = (sentiment: number | undefined): string => {
    if (sentiment === undefined) return '#D3D3D3'; // Default grey for states with no data
    if (sentiment > 0.2) return '#28a745'; // Green for positive
    if (sentiment < -0.2) return '#dc3545'; // Red for negative
    return '#ffc107'; // Yellow for neutral
  };

  // Sets the style for each state layer on the map
  const style = (feature: any) => {
    // This line is corrected to match your GeoJSON file
    const stateName = feature.properties.NAME_1;
    const stateInfo = sentimentData.find(s => s.state === stateName);
    const sentiment = stateInfo ? stateInfo.sentiment : undefined;

    return {
      fillColor: getColor(sentiment),
      weight: 1,
      opacity: 1,
      color: 'white',
      fillOpacity: 0.7,
    };
  };

  // Defines the interactivity for each state feature (hover, click, etc.)
  const onEachFeature = (feature: any, layer: Layer) => {
    // --- MOUSEOVER: Highlight feature ---
    layer.on('mouseover', (e: LeafletMouseEvent) => {
      const targetLayer = e.target;
      targetLayer.setStyle({
        weight: 3,
        color: '#666',
        fillOpacity: 0.9,
      });
    });

    // --- MOUSEOUT: Reset highlight ---
    layer.on('mouseout', (e: LeafletMouseEvent) => {
      const targetLayer = e.target;
      // This is a way to reset the style back to its original state
      (e.target as any).setStyle(style(feature));
    });

    // --- CLICK: Bind a popup with state info ---
    const stateName = feature.properties.NAME_1; // Corrected property
    const stateInfo = sentimentData.find(s => s.state === stateName);
    const sentimentText = stateInfo ? stateInfo.sentiment.toFixed(2) : 'No Data';
    layer.bindPopup(`<strong>${stateName}</strong><br/>Avg. Sentiment: ${sentimentText}`);
  };

  return (
    <MapContainer center={position} zoom={5} style={{ height: '600px', width: '100%' }} scrollWheelZoom={false}>
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      <GeoJSON
        data={statesData as any}
        style={style}
        onEachFeature={onEachFeature}
      />
    </MapContainer>
  );
}