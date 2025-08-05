import { MapContainer, TileLayer } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { MapEvents } from './MapEvents';
import { MAP_CENTER, TILE_URLS } from '../../shared/config/map-view.config';
import { useTheme } from '../../shared/hooks/useTheme';

interface MapViewProps {
  onMapMove: () => void;
  onMapClick: () => void;
}

export const MapView = ({ onMapMove, onMapClick }: MapViewProps) => {
  const isDarkMode = useTheme();

  return (
    <MapContainer
      center={MAP_CENTER}
      zoom={13}
      scrollWheelZoom
      zoomControl={false}
      style={{ height: '100%', width: '100%' }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url={isDarkMode ? TILE_URLS.DARK : TILE_URLS.LIGHT}
      />
      <MapEvents onMapMove={onMapMove} onMapClick={onMapClick} />
    </MapContainer>
  );
};
