'use client';

import { useEffect, useState, useMemo, useRef } from 'react';
import { MapContainer, TileLayer, Marker, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin } from 'lucide-react';

// Client-side only fix for Leaflet icons in Next.js
const iconUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png';
const iconRetinaUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png';
const shadowUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png';

// Fix for default markers
const DefaultIcon = L.icon({
    iconUrl,
    iconRetinaUrl,
    shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface PinDropMapProps {
    onLocationSelect: (lat: number, lng: number) => void;
    initialPosition?: [number, number]; // [lat, lng]
}

// Component to handle map clicks and drag events
function LocationMarker({ onLocationSelect, position, setPosition }: {
    onLocationSelect: (lat: number, lng: number) => void;
    position: [number, number];
    setPosition: (pos: [number, number]) => void;
}) {
    const map = useMapEvents({
        click(e) {
            const { lat, lng } = e.latlng;
            setPosition([lat, lng]);
            onLocationSelect(lat, lng);
            map.flyTo(e.latlng, map.getZoom());
        },
        dragend() {
            const center = map.getCenter();
            setPosition([center.lat, center.lng]);
            onLocationSelect(center.lat, center.lng);
        }
    });

    return position === null ? null : (
        <Marker position={position}></Marker>
    );
}

// Map Controller to center initially
function MapController({ center }: { center: [number, number] }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center);
    }, [center, map]);
    return null;
}

export default function PinDropMap({ onLocationSelect, initialPosition }: PinDropMapProps) {
    // Default to Angeles City coords if none provided
    const ANGELES_COORDS: [number, number] = [15.1472, 120.5847];
    const [position, setPosition] = useState<[number, number]>(initialPosition || ANGELES_COORDS);

    // Initial load tracking
    const [isMounted, setIsMounted] = useState(false);
    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return (
            <div className="h-[400px] w-full bg-slate-900 animate-pulse rounded-xl flex items-center justify-center text-slate-500">
                Loading Map...
            </div>
        );
    }

    return (
        <div className="h-[400px] w-full rounded-xl overflow-hidden border border-slate-700 relative z-0">
            <MapContainer
                center={position}
                zoom={14}
                scrollWheelZoom={true}
                style={{ height: "100%", width: "100%" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {/* Center Marker Fixed in UI if we wanted a "drag map to pin" style, 
                     but for now we use a clickable/draggable marker logic */}
                <LocationMarker
                    onLocationSelect={onLocationSelect}
                    position={position}
                    setPosition={setPosition}
                />
                <MapController center={position} />
            </MapContainer>

            {/* Overlay Instruction */}
            <div className="absolute top-4 left-0 right-0 z-[1000] flex justify-center pointer-events-none">
                <div className="bg-slate-900/90 backdrop-blur text-white px-4 py-2 rounded-full text-xs font-medium border border-slate-700 shadow-xl flex items-center gap-2">
                    <MapPin className="w-3 h-3 text-fuchsia-500" />
                    Tap map to pin location
                </div>
            </div>
        </div>
    );
}
