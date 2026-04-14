import React, { useEffect, useState } from 'react';
import { Car, Layers, Crosshair, MapPin, Navigation, Share2 } from 'lucide-react';
import Layout from '../components/Layout';

export default function MapScreen() {
  const [location, setLocation] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem('parked_location');
    if (saved) {
      setLocation(JSON.parse(saved));
    }
  }, []);

  const timeAgo = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now.getTime() - date.getTime()) / 60000);
    if (diff < 60) return `${diff}m`;
    const hours = Math.floor(diff / 60);
    const mins = diff % 60;
    return `${hours}h ${mins}m`;
  };

  return (
    <Layout transparentHeader>
      <main className="relative flex-grow w-full h-full">
        {/* The Map Background */}
        <div className="absolute inset-0 z-0">
          <img 
            alt="City Map" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbh1RZoE3Au0Ic6NtlkzonjhHU92z9Th_VGB2cVnllkDNLvyVsyggOL9BKrO-sDvwHkCuuOenb9LTnEnEuzHxWENQDBtRUwc3E5lM4eM92U9rix5itp5VxpuCrdSpmn9ZQwn3QuHXz3X-plSvLifvhvck4vU30SUyTgsSf1bQ6-4PWa_7yaz1WxAJASXaSjVZa67GaS48mNZd358KcFowtYTGX_6nhHdLV9cg4ChhY1PkTBOb90Jpa9jubBOlsKogXG3WWdIQZbwFs"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f7f9fc]/40 via-transparent to-[#f7f9fc]/60 pointer-events-none"></div>
        </div>
        
        {/* Pulse Marker (The Kinetic Guardian) */}
        {location && (
          <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
            <div className="relative flex items-center justify-center">
              {/* Pulse Rings */}
              <div className="absolute w-24 h-24 bg-primary/20 rounded-full animate-ping"></div>
              <div className="absolute w-12 h-12 bg-primary/30 rounded-full"></div>
              
              {/* Car Pin */}
              <div className="relative z-20 bg-primary bg-gradient-to-br from-primary to-primary-container p-3 rounded-2xl shadow-xl border-2 border-white/40 active:scale-90 transition-transform duration-200">
                <Car className="text-white" size={32} />
              </div>
              
              {/* Floating Label */}
              <div className="absolute top-full mt-4 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg whitespace-nowrap border border-outline-variant/20">
                <span className="text-on-surface font-extrabold text-xs tracking-wider uppercase">MI COCHE • APARCADO</span>
              </div>
            </div>
          </div>
        )}
        
        {/* Floating UI Tools */}
        <div className="absolute top-6 right-6 flex flex-col gap-3 z-20">
          <button className="w-12 h-12 rounded-xl bg-white/90 backdrop-blur-xl flex items-center justify-center text-secondary shadow-lg hover:bg-white transition-all">
            <Layers size={24} />
          </button>
          <button className="w-12 h-12 rounded-xl bg-white/90 backdrop-blur-xl flex items-center justify-center text-secondary shadow-lg hover:bg-white transition-all">
            <Crosshair size={24} />
          </button>
        </div>
        
        {/* Contextual Detail Card (Glassmorphic) */}
        <div className="absolute bottom-6 left-6 right-6 z-30">
          <div className="bg-white/80 backdrop-blur-3xl rounded-[2.5rem] p-6 shadow-2xl border border-white/50 flex flex-col gap-6">
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <p className="font-['Inter'] text-[10px] uppercase tracking-widest font-bold text-outline">Estado de Estacionamiento</p>
                <h2 className="text-2xl font-extrabold text-on-surface tracking-tight leading-tight">
                  {location ? `Estacionado hace ${timeAgo(location.timestamp)}` : 'Sin ubicación guardada'}
                </h2>
                <div className="flex items-center gap-2 text-on-surface-variant mt-2">
                  <MapPin className="text-secondary" size={16} />
                  <span className="text-sm font-medium">{location?.address || 'N/A'}</span>
                </div>
              </div>
              <div className="bg-secondary-container/20 px-3 py-1.5 rounded-full border border-secondary/10 shrink-0">
                <div className="flex items-center gap-1.5">
                  <div className={`w-2 h-2 rounded-full bg-secondary ${location ? 'animate-pulse' : ''}`}></div>
                  <span className="text-[10px] font-black text-on-secondary-container tracking-tighter uppercase">GPS LIVE</span>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button 
                onClick={() => {
                  if (location) {
                    window.open(`https://www.google.com/maps/dir/?api=1&destination=${location.lat},${location.lng}`, '_blank');
                  } else {
                    alert('Primero aparca tu coche en la pantalla de inicio');
                  }
                }}
                className="flex-grow bg-gradient-to-br from-primary to-primary-container text-white h-14 rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/30 active:scale-[0.98] transition-transform"
              >
                <Navigation size={20} />
                Cómo llegar
              </button>
              <button className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary hover:bg-secondary/20 transition-colors shrink-0">
                <Share2 size={24} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}

