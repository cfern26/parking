import React, { useState, useEffect } from 'react';
import { MapPin, Car, Ruler, ShieldCheck, ChevronRight, Loader2 } from 'lucide-react';
import Layout from '../components/Layout';

export default function Home() {
  const [isLocating, setIsLocating] = useState(false);
  const [lastLocation, setLastLocation] = useState<any>(null);
  const [address, setAddress] = useState('Buscando ubicación...');

  useEffect(() => {
    const saved = localStorage.getItem('parked_location');
    if (saved) {
      const parsed = JSON.parse(saved);
      setLastLocation(parsed);
      setAddress(parsed.address || 'Ubicación guardada');
    } else {
      setAddress('Pulsa para aparcar');
    }
  }, []);

  const handlePark = () => {
    if (!navigator.geolocation) {
      alert('La geolocalización no está soportada por tu navegador');
      return;
    }

    setIsLocating(true);
    setAddress('Obteniendo coordenadas...');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        // Reverse geocoding (mock or real)
        // For now, we'll use a placeholder or a simple fetch if possible
        try {
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          const data = await response.json();
          const displayAddress = data.display_name.split(',').slice(0, 2).join(',');
          
          const locationData = {
            id: Date.now().toString(),
            lat: latitude,
            lng: longitude,
            address: displayAddress,
            timestamp: new Date().toISOString()
          };

          localStorage.setItem('parked_location', JSON.stringify(locationData));
          
          // Update history
          const history = JSON.parse(localStorage.getItem('parking_history') || '[]');
          history.unshift(locationData);
          localStorage.setItem('parking_history', JSON.stringify(history.slice(0, 10))); // Keep last 10
          
          setLastLocation(locationData);
          setAddress(displayAddress);
        } catch (error) {
          const locationData = {
            id: Date.now().toString(),
            lat: latitude,
            lng: longitude,
            address: `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
            timestamp: new Date().toISOString()
          };
          localStorage.setItem('parked_location', JSON.stringify(locationData));
          
          const history = JSON.parse(localStorage.getItem('parking_history') || '[]');
          history.unshift(locationData);
          localStorage.setItem('parking_history', JSON.stringify(history.slice(0, 10)));
          
          setLastLocation(locationData);
          setAddress(`${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
        }
        
        setIsLocating(false);
      },
      (error) => {
        console.error(error);
        alert('Error al obtener la ubicación. Asegúrate de dar permisos.');
        setIsLocating(false);
        setAddress('Error de ubicación');
      },
      { enableHighAccuracy: true }
    );
  };

  return (
    <Layout>
      <main className="flex-1 relative flex flex-col items-center justify-between py-8 px-6 overflow-hidden">
        {/* Map Background Texture */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-[0.08] grayscale brightness-125" 
          style={{ 
            backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuD3f7D2L52WZ0tmed2PNtmg3KzMMe4m4_nPzTtihA_DeP8W_KDrSeLy9EnX7w7b6-BZl3bilmfZKnIN1CUcrDTv8oSXEY-qyFhlcpVwWxvQ9nFdL0trVGcRt4bew_6r1IGrN72VVoRGrj2Y3LfG5nI2_Qd91-lC4SCqbD2_f7_WS5rg5FAxlUuz7yWdgRCwDsqt-dxOIjLUU_KE7yRjCvXTQxKIPwhX8iqnztMQyVfCz6Og3uTvQN0udYyNRqxveM-81WoK6Jtx3sl0)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        ></div>
        
        {/* Location Header */}
        <div className="relative z-10 w-full flex flex-col items-center text-center space-y-4 mt-4">
          <div className="flex items-center gap-2 px-5 py-3 bg-surface-container-lowest/70 backdrop-blur-md rounded-full shadow-sm border border-outline-variant/5">
            <MapPin className="text-secondary" size={18} />
            <span className="text-xs font-bold tracking-widest text-on-surface-variant uppercase">{address}</span>
          </div>
          <p className="text-3xl font-extrabold tracking-tight text-on-surface mt-6">
            {lastLocation ? 'Coche localizado' : 'Aparca tu coche'}
          </p>
        </div>
        
        {/* Central Action Area */}
        <div className="relative z-10 flex flex-col items-center justify-center py-12 my-auto">
          {/* Pulsing Signal Rings */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className={`w-72 h-72 rounded-full border border-primary/10 ${isLocating ? 'animate-ping' : ''} opacity-20`}></div>
            <div className="absolute w-80 h-80 rounded-full border border-primary/10 opacity-10"></div>
          </div>
          
          {/* Main Button: Aparcar Aquí */}
          <button 
            onClick={handlePark}
            disabled={isLocating}
            className={`relative group flex flex-col items-center justify-center w-64 h-64 rounded-full bg-gradient-to-br from-primary to-primary-container shadow-[0px_20px_50px_rgba(69,23,0,0.2)] active:scale-95 transition-all duration-300 ${isLocating ? 'opacity-80' : ''}`}
          >
            <div className="absolute inset-2 rounded-full border-2 border-white/10 group-hover:border-white/20 transition-colors"></div>
            {isLocating ? (
              <Loader2 className="text-white mb-4 animate-spin" size={72} strokeWidth={1.5} />
            ) : (
              <Car className="text-white mb-4" size={72} strokeWidth={1.5} />
            )}
            <span className="text-white font-bold tracking-tight text-xl">
              {isLocating ? 'Localizando...' : 'Aparcar Aquí'}
            </span>
          </button>
        </div>
        
        {/* Bento Stats Grid */}
        <div className="relative z-10 w-full grid grid-cols-1 gap-4 max-w-md mb-8">
          {/* Card: Distance */}
          <div className="bg-surface-container-lowest p-5 rounded-xl shadow-sm flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <Ruler className="text-secondary" size={20} />
              <span className="text-[10px] font-bold text-outline uppercase tracking-widest">Estado</span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black text-on-surface">
                {lastLocation ? 'Aparcado' : 'No aparcado'}
              </span>
            </div>
          </div>
          
          {/* Large Status Card */}
          <div className="bg-secondary/10 p-5 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center shadow-lg">
                <ShieldCheck className="text-white" size={24} />
              </div>
              <div>
                <h3 className="text-on-surface font-bold">Sistema Activo</h3>
                <p className="text-on-surface-variant text-sm">Vigilancia activada</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}

