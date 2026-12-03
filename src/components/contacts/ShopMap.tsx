import { useMantineTheme } from '@mantine/core';
import 'leaflet/dist/leaflet.css';
import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet';
import { shopContacts } from './shopContacts';
import styles from './ShopMap.module.scss';

const MAP_ZOOM = 16;

export function ShopMap() {
  const theme = useMantineTheme();
  const markerColor = theme.colors[theme.primaryColor][6];

  return (
    <MapContainer
      center={shopContacts.location}
      zoom={MAP_ZOOM}
      scrollWheelZoom={true}
      className={styles.map}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <CircleMarker
        center={shopContacts.location}
        radius={12}
        pathOptions={{ color: markerColor, fillOpacity: 0.6 }}
      >
        <Popup>
          {shopContacts.name}
          <br />
          {shopContacts.address}
        </Popup>
      </CircleMarker>
    </MapContainer>
  );
}
