import React, { useEffect, useState } from 'react';
import { Search, Clock, Shield, AlertTriangle, ParkingCircle, Lock, MapPin } from 'lucide-react';
import Layout from '../components/Layout';

export default function History() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('parking_history');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' });
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <Layout>
      <main className="max-w-2xl mx-auto px-6 py-8 w-full">
        {/* Editorial Header Section */}
        <section className="mb-10">
          <span className="text-[10px] text-[#737781] uppercase tracking-[0.05em] font-bold">Actividad Reciente</span>
          <h2 className="text-4xl font-extrabold tracking-tight text-on-surface mt-2 mb-4">Historial de Parking</h2>
          <div className="h-1 w-12 bg-gradient-to-r from-primary to-primary-container rounded-full"></div>
        </section>
        
        {/* Search / Filter Area */}
        <div className="mb-8 relative">
          <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-outline">
            <Search size={20} />
          </div>
          <input 
            className="w-full bg-surface-container-high border-none rounded-xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-secondary text-base placeholder:text-outline-variant outline-none" 
            placeholder="Buscar direcciones o fechas..." 
            type="text"
          />
        </div>
        
        {/* History List */}
        <div className="space-y-6">
          {history.length === 0 ? (
            <div className="text-center py-12">
              <ParkingCircle size={48} className="mx-auto text-outline-variant mb-4 opacity-20" />
              <p className="text-on-surface-variant font-medium">Aún no hay historial de parking</p>
            </div>
          ) : (
            <div className="space-y-4">
              {history.map((item, index) => (
                <div key={item.id || index} className="group relative bg-surface-container-lowest rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0px_0px_24px_rgba(25,28,30,0.06)] active:scale-[0.98]">
                  <div className="flex flex-col md:flex-row h-full">
                    <div className="relative w-full md:w-32 h-32 md:h-auto overflow-hidden bg-secondary/5 flex items-center justify-center">
                       <MapPin className="text-secondary/40" size={32} />
                    </div>
                    <div className="flex-1 p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-bold text-lg text-on-surface leading-tight truncate pr-2">
                            {item.address.split(',')[0]}
                          </h4>
                          <span className="text-[11px] font-bold text-secondary bg-secondary-fixed-dim px-2 py-0.5 rounded-full shrink-0">
                            {formatTime(item.timestamp)}
                          </span>
                        </div>
                        <p className="text-sm text-on-surface-variant font-medium truncate">
                          {item.address}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center gap-4">
                        <div className="flex items-center gap-1">
                          <Clock size={16} className="text-outline" />
                          <span className="text-[10px] text-[#737781]">{formatDate(item.timestamp)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Shield size={16} className="text-outline" />
                          <span className="text-[10px] text-[#737781]">Guardado</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </Layout>
  );
}

