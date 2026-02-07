'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { DirectoryListing } from '@/types/content';

// Fix icons
const iconUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png';
const iconRetinaUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png';
const shadowUrl = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png';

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

// Custom icons based on category (using colored versions of default for simplicity, or we could use custom SVGs)
// For now we use the default blue pin.

interface DirectoryMapProps {
    listings: DirectoryListing[];
    center?: [number, number];
    zoom?: number;
}

// Controller to auto-fit bounds
function BoundsController({ listings }: { listings: DirectoryListing[] }) {
    const map = useMap();

    useEffect(() => {
        if (listings.length === 0) return;

        // Mock coordinates logic since our mock data might not have coords yet
        // In a real app, listings would have exact lat/lng.
        // For this demo, we'll randomize slightly around Angeles City to show the "scattering" effect
        // if they don't have explicit coords.
    }, [listings, map]);

    return null;
}

export default function DirectoryMap({ listings }: DirectoryMapProps) {
    const [isMounted, setIsMounted] = useState(false);

    // Angeles City Center
    const DEFAULT_CENTER: [number, number] = [15.1472, 120.5847];

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return (
            <div className="h-[600px] w-full bg-slate-900 animate-pulse flex items-center justify-center text-slate-500 rounded-xl">
                Loading Directory Map...
            </div>
        );
    }

    return (
        <div className="h-[600px] w-full rounded-xl overflow-hidden border border-slate-700 shadow-2xl relative z-0">
            <MapContainer
                center={DEFAULT_CENTER}
                zoom={13}
                scrollWheelZoom={true}
                style={{ height: "100%", width: "100%" }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {listings.map((listing, index) => {
                    // Generate pseudo-random coords around Angeles if missing
                    // deterministic random based on string id
                    const pseudoRandomOffset = (id: string, seed: number) => {
                        let hash = 0;
                        for (let i = 0; i < id.length; i++) hash = id.charCodeAt(i) + ((hash << 5) - hash);
                        const sin = Math.sin(hash + seed);
                        return sin * 0.02; // spread by ~2km
                    };

                    const lat = 15.1472 + pseudoRandomOffset(listing.id, 1);
                    const lng = 120.5847 + pseudoRandomOffset(listing.id, 2);

                    return (
                        <Marker key={listing.id} position={[lat, lng]}>
                            <Popup className="custom-popup">
                                <div className="p-2 min-w-[200px]">
                                    <h3 className="font-bold text-slate-900 text-base mb-1">{listing.name}</h3>
                                    <div className="flex items-center gap-1 mb-2">
                                        <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                                        <span className="text-xs font-medium text-slate-600">{listing.average_rating} ({listing.review_count})</span>
                                        <span className="text-xs text-slate-400 ml-1">• {listing.category}</span>
                                    </div>
                                    <Link
                                        href={`/directory/${listing.city.toLowerCase().replace(/\s+/g, '-')}/${listing.category}/${listing.slug}`}
                                        className="inline-flex items-center text-xs font-bold text-fuchsia-600 hover:text-fuchsia-700 uppercase tracking-wider"
                                    >
                                        View Details <ArrowRight className="w-3 h-3 ml-1" />
                                    </Link>
                                </div>
                            </Popup>
                        </Marker>
                    );
                })}
            </MapContainer>
        </div>
    );
}
