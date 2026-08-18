import { divIcon } from "leaflet";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const PIN_ICON = divIcon({
  className: "",
  html: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="36" height="46" fill="none">
    <path d="M12 23S4 15.5 4 9.5a8 8 0 1 1 16 0c0 6-8 13.5-8 13.5Z" fill="#1f6f54"/>
    <path d="M12 13a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" fill="#fff"/>
  </svg>`,
  iconSize: [36, 46],
  iconAnchor: [18, 44],
  popupAnchor: [0, -40],
});

const PropertyMap = ({ listing }) => {
  if (typeof listing.lat !== "number" || typeof listing.lng !== "number") return null;

  const position = [listing.lat, listing.lng];

  return (
    <div className="relative z-0 mt-5 overflow-hidden rounded-2xl ring-1 ring-border/60">
      <MapContainer center={position} zoom={15} scrollWheelZoom={false} className="h-72 w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position} icon={PIN_ICON}>
          <Popup>{listing.address}</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default PropertyMap;
