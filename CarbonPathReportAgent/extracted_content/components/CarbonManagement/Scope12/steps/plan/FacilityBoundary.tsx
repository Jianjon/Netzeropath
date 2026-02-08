import React, { useState, useCallback } from 'react';
import { Facility, OrgEntity } from '../../types';
import { MapPin, Building, Plus, Trash2, Home, AlertCircle } from 'lucide-react';
import { GoogleMap, useJsApiLoader, Marker, Circle } from '@react-google-maps/api';

interface Props {
    data: Facility[];
    orgEntities: OrgEntity[];
    onUpdate: (data: Facility[]) => void;
    onBack: () => void;
    onNext: () => void;
}

// Default Key from Environment or Memory
const GOOGLE_MAPS_API_KEY = 'AIzaSyDlbVAeyH1uKQn2EezjiRNK0LnngBx81zQ';

const containerStyle = {
    width: '100%',
    height: '100%'
};

const defaultCenter = {
    lat: 25.0330,
    lng: 121.5654 // Taipei 101
};

export const FacilityBoundary: React.FC<Props> = ({ data, orgEntities, onUpdate, onBack, onNext }) => {
    // New Facility State
    const [newName, setNewName] = useState('');
    const [newLocation, setNewLocation] = useState('');
    const [newOrgId, setNewOrgId] = useState('');
    const [newType, setNewType] = useState<Facility['type']>('Owned');

    // Map State
    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: GOOGLE_MAPS_API_KEY
    });

    const [map, setMap] = useState<google.maps.Map | null>(null);

    const onLoad = useCallback((map: google.maps.Map) => {
        setMap(map);
    }, []);

    const onUnmount = useCallback(() => {
        setMap(null);
    }, []);

    // Geocoding Logic
    const handleAdd = async () => {
        if (!newName || !newLocation || !newOrgId) return;

        let lat = defaultCenter.lat;
        let lng = defaultCenter.lng;

        // Try Geocoding if API is loaded
        if (isLoaded && window.google) {
            try {
                const geocoder = new window.google.maps.Geocoder();
                const result = await geocoder.geocode({ address: newLocation });

                if (result.results?.[0]?.geometry?.location) {
                    lat = result.results[0].geometry.location.lat();
                    lng = result.results[0].geometry.location.lng();

                    // Auto-center map to new location
                    map?.panTo({ lat, lng });
                }
            } catch (e) {
                console.error("Geocoding failed:", e);
                // Fallback to random offset near default center if geocoding fails
                lat = defaultCenter.lat + (Math.random() - 0.5) * 0.1;
                lng = defaultCenter.lng + (Math.random() - 0.5) * 0.1;
            }
        }

        const newFacility: Facility = {
            id: Date.now().toString(),
            name: newName,
            location: newLocation,
            type: newType,
            area: 0,
            employees: 0,
            orgEntityId: newOrgId,
            coordinates: { lat, lng } // Store coordinates
        };

        onUpdate([...data, newFacility]);
        setNewName('');
        setNewLocation('');
    };

    const handleDelete = (id: string) => {
        onUpdate(data.filter(f => f.id !== id));
    };

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Instructional Banner */}
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                <h3 className="font-bold text-blue-800 mb-2">Step 2: 營運場址與邊界 (Geo-based Boundary)</h3>
                <p className="text-sm text-blue-600 opacity-90">
                    結合 Google Maps 進行地理邊界確認。輸入地址後，系統將自動定位並標示該場址。<br />
                    (Geocoding API 啟用中：輸入 "台北市信義區..." 即可自動定位)
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[600px]">
                {/* Left: Facility Management List */}
                <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col">
                    <div className="p-4 border-b border-gray-200 bg-gray-50 font-bold text-gray-700">
                        場址清單 ({data.length})
                    </div>

                    {/* Add New Form */}
                    <div className="p-4 border-b border-gray-200 bg-white space-y-3">
                        <input
                            className="w-full text-sm border-gray-300 rounded px-2 py-1.5"
                            placeholder="場址名稱 (e.g. 台南二廠)"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                        />
                        <input
                            className="w-full text-sm border-gray-300 rounded px-2 py-1.5"
                            placeholder="輸入地址 (自動定位)..."
                            value={newLocation}
                            onChange={(e) => setNewLocation(e.target.value)}
                        />
                        <div className="flex gap-2">
                            <select
                                className="w-full text-sm border-gray-300 rounded px-2 py-1.5 bg-white"
                                value={newOrgId}
                                onChange={(e) => setNewOrgId(e.target.value)}
                            >
                                <option value="">隸屬組織...</option>
                                {orgEntities.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                            </select>
                            <select
                                className="w-1/2 text-sm border-gray-300 rounded px-2 py-1.5 bg-white"
                                value={newType}
                                onChange={(e) => setNewType(e.target.value as Facility['type'])}
                            >
                                <option value="Owned">自有</option>
                                <option value="Leased">租賃</option>
                            </select>
                        </div>
                        <button
                            onClick={handleAdd}
                            disabled={!newName || !newOrgId}
                            className="w-full bg-blue-600 text-white rounded py-1.5 text-sm font-bold hover:bg-blue-700 disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            <Plus className="w-4 h-4" />
                            新增並定位
                        </button>
                    </div>

                    {/* List */}
                    <div className="flex-1 overflow-y-auto p-2 space-y-2">
                        {data.map((fac, idx) => (
                            <div key={fac.id} className="p-3 border border-gray-100 rounded hover:bg-gray-50 group relative">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-2">
                                        {fac.type === 'Owned' ? <Building className="w-4 h-4 text-blue-600" /> : <Home className="w-4 h-4 text-amber-600" />}
                                        <span className="font-medium text-sm text-gray-800">{fac.name}</span>
                                    </div>
                                    <button
                                        onClick={() => handleDelete(fac.id)}
                                        className="text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="text-xs text-gray-500 mt-1 pl-6">
                                    {fac.location}
                                </div>
                                <div className="mt-2 flex gap-2 pl-6">
                                    <span className={`text-[10px] px-2 py-0.5 rounded-full ${fac.type === 'Owned' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'}`}>
                                        {fac.type === 'Owned' ? 'Operational Control' : 'Leased Asset'}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Real Google Map */}
                <div className="lg:col-span-2 bg-gray-100 rounded-xl overflow-hidden shadow-inner relative border border-gray-300">
                    {isLoaded ? (
                        <GoogleMap
                            mapContainerStyle={containerStyle}
                            center={defaultCenter}
                            zoom={12}
                            onLoad={onLoad}
                            onUnmount={onUnmount}
                            options={{
                                streetViewControl: false,
                                mapTypeControl: false,
                            }}
                        >
                            {/* Render Markers for Facilities */}
                            {data.map((fac, idx) => {
                                // Use stored coordinates or fallback to mock
                                const position = (fac as any).coordinates || {
                                    lat: defaultCenter.lat + (Math.random() - 0.5) * 0.1,
                                    lng: defaultCenter.lng + (Math.random() - 0.5) * 0.1
                                };

                                return (
                                    <React.Fragment key={fac.id}>
                                        <Marker
                                            position={position}
                                            label={{
                                                text: (idx + 1).toString(),
                                                color: 'white',
                                                fontSize: '12px'
                                            }}
                                            title={fac.name}
                                        />
                                        {/* Geofence Visualization */}
                                        <Circle
                                            center={position}
                                            radius={500} // 500m radius
                                            options={{
                                                fillColor: fac.type === 'Owned' ? '#2563EB' : '#D97706',
                                                fillOpacity: 0.2,
                                                strokeColor: fac.type === 'Owned' ? '#2563EB' : '#D97706',
                                                strokeOpacity: 0.8,
                                                strokeWeight: 2,
                                            }}
                                        />
                                    </React.Fragment>
                                );
                            })}
                        </GoogleMap>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                            Loading Google Maps...
                        </div>
                    )}

                    {/* Overlay Legend */}
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur p-3 rounded-lg shadow-lg border border-gray-200 text-xs">
                        <div className="mb-2 font-bold text-gray-700">圖例 (Legend)</div>
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-3 h-3 rounded-full bg-blue-500 opacity-50 border border-blue-600"></div>
                            <span>自有設施 (Scope 1+2)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-amber-500 opacity-50 border border-amber-600"></div>
                            <span>租賃資產 (Scope 3/Check)</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex justify-between pt-4">
                <button
                    onClick={onBack}
                    className="text-gray-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition-colors border border-gray-300 font-medium"
                >
                    上一步
                </button>
                <button
                    onClick={onNext}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-sm flex items-center"
                >
                    下一步
                </button>
            </div>
        </div>
    );
};
