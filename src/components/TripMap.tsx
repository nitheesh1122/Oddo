"use client";

import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect } from "react";

// Fix for default marker icon
const icon = L.icon({
    iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
    iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
    shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
});

export default function TripMap({ stops }: { stops: any[] }) {
    // Default center (Paris) if no stops
    const defaultCenter: [number, number] = [48.8566, 2.3522];
    const center = stops.length > 0 && stops[0].city ? [stops[0].city.latitude, stops[0].city.longitude] as [number, number] : defaultCenter;

    const polylinePositions = stops
        .filter(stop => stop.city)
        .map(stop => [stop.city.latitude, stop.city.longitude] as [number, number]);

    return (
        <MapContainer center={center} zoom={4} style={{ height: "100%", width: "100%", borderRadius: 12 }}>
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {stops.map((stop) => (
                stop.city && (
                    <Marker
                        key={stop.id}
                        position={[stop.city.latitude, stop.city.longitude]}
                        icon={icon}
                    >
                        <Popup>
                            <strong>{stop.city.name}</strong><br />
                            {new Date(stop.arrivalDate).toLocaleDateString()}
                        </Popup>
                    </Marker>
                )
            ))}
            {polylinePositions.length > 1 && (
                <Polyline positions={polylinePositions} color="#00EB5B" weight={4} opacity={0.8} />
            )}
        </MapContainer>
    );
}
