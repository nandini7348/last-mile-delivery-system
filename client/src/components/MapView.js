import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "300px",
};

// default center (India)
const center = {
  lat: 28.6139,
  lng: 77.2090,
};

function MapView({ pickup, delivery }) {
  return (
    <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={5}>
        {/* Pickup Marker */}
        {pickup && (
          <Marker
            position={{
              lat: pickup.lat,
              lng: pickup.lng,
            }}
            label="P"
          />
        )}

        {/* Delivery Marker */}
        {delivery && (
          <Marker
            position={{
              lat: delivery.lat,
              lng: delivery.lng,
            }}
            label="D"
          />
        )}
      </GoogleMap>
    </LoadScript>
  );
}

export default MapView;