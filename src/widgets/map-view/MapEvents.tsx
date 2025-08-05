import { useMapEvents } from 'react-leaflet';

interface MapEventsProps {
  onMapMove: () => void;
  onMapClick?: () => void;
}

export const MapEvents = ({ onMapMove, onMapClick }: MapEventsProps) => {
  useMapEvents({
    dragstart: () => onMapMove(),
    zoomstart: () => onMapMove(),
    click: () => {
      if (onMapClick) onMapClick();
    },
  });

  return null;
};
