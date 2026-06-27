import React, { useState } from 'react';
import { Plane, PlaneTakeoff, PlaneLanding, Clock, CalendarCheck, Users, Ticket, Copy, CheckCircle } from 'lucide-react';

const flights = [
  {
    id: 1,
    airline: 'Avianca',
    passengers: 'Familia Suarez Caballero',
    pnr: 'CSLYM6',
    theme: {
      primary: 'bg-red-600',
      light: 'bg-red-50',
      text: 'text-red-700',
      border: 'border-red-200'
    },
    outbound: {
      title: 'Vuelo de Ida',
      date: '1 de julio',
      checkIn: '29 de junio',
      airportTime: '2:00 PM'
    },
    inbound: {
      title: 'Vuelo de Regreso',
      date: '4 de julio',
      checkIn: '2 de julio',
      airportTime: '12:00 PM'
    }
  },
  {
    id: 2,
    airline: 'JetSmart',
    passengers: 'Mario Suarez',
    pnr: 'O6YB9C',
    theme: {
      primary: 'bg-blue-600',
      light: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200'
    },
    outbound: {
      title: 'Vuelo de Ida',
      date: '1 de julio',
      checkIn: '28 de junio',
      airportTime: '1:00 PM'
    },
    inbound: {
      title: 'Vuelo de Regreso',
      date: '4 de julio',
      checkIn: '1 de julio',
      airportTime: '12:00 PM'
    }
  }
];

export default function FlightItinerary() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = (text, id) => {
    // Usamos este método para asegurar compatibilidad en navegadores móviles
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    
    // Animación visual de confirmación
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-6 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="mb-10 text-center space-y-3">
          <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-sm mb-2">
            <Plane className="w-8 h-8 text-slate-800" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 tracking-tight">
            Mi Itinerario de Viaje
          </h1>
          <p className="text-slate-500 font-medium text-lg">
            Julio 2026 • Información de vuelos y check-in
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {flights.map((flight) => (
            <div 
              key={flight.id} 
              className={`bg-white rounded-2xl shadow-lg overflow-hidden border border-slate-200 hover:shadow-xl transition-shadow duration-300 flex flex-col`}
            >
              {/* Header de la Tarjeta */}
              <div className={`${flight.theme.primary} text-white p-5 flex justify-between items-center`}>
                <div>
                  <h2 className="text-2xl font-bold tracking-wide">{flight.airline}</h2>
                  <div className="flex items-center mt-1 text-white/90 text-sm">
                    <Users className="w-4 h-4 mr-1.5" />
                    <span className="font-medium">{flight.passengers}</span>
                  </div>
                </div>
                <div className="text-right bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                  <p className="text-xs font-semibold uppercase tracking-wider mb-0.5">Reserva (PNR)</p>
                  <div className="flex items-center space-x-1.5">
                    <Ticket className="w-4 h-4" />
                    <span className="text-xl font-mono font-bold tracking-widest">{flight.pnr}</span>
                    <button 
                      onClick={() => handleCopy(flight.pnr, flight.id)}
                      className="ml-2 p-1.5 hover:bg-white/30 rounded-md transition-all duration-200 active:scale-90 flex items-center justify-center"
                      title="Copiar código de reserva"
                    >
                      {copiedId === flight.id ? (
                        <CheckCircle className="w-5 h-5 text-green-300 drop-shadow-md" />
                      ) : (
                        <Copy className="w-5 h-5 opacity-90 hover:opacity-100" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              {/* Contenido de la Tarjeta */}
              <div className="p-6 flex-grow flex flex-col gap-6">
                
                {/* Sección de Ida */}
                <div className={`rounded-xl p-5 border ${flight.theme.border} ${flight.theme.light}`}>
                  <div className="flex items-center mb-4 pb-2 border-b border-white/50">
                    <PlaneTakeoff className={`w-5 h-5 mr-2 ${flight.theme.text}`} />
                    <h3 className={`text-lg font-bold ${flight.theme.text}`}>{flight.outbound.title}</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white/80 rounded-lg p-3 shadow-sm">
                      <p className="text-xs text-slate-500 font-semibold uppercase mb-1">Fecha de Salida</p>
                      <p className="font-bold text-slate-800 text-sm md:text-base">{flight.outbound.date}</p>
                    </div>
                    <div className="bg-white/80 rounded-lg p-3 shadow-sm flex flex-col justify-center">
                      <div className="flex items-center text-slate-600 mb-1">
                        <CalendarCheck className="w-3.5 h-3.5 mr-1" />
                        <p className="text-xs font-semibold uppercase">Check-in</p>
                      </div>
                      <p className="font-bold text-slate-800 text-sm">{flight.outbound.checkIn}</p>
                    </div>
                    <div className="bg-white/80 rounded-lg p-3 shadow-sm flex flex-col justify-center border-l-2 border-l-orange-400">
                      <div className="flex items-center text-slate-600 mb-1">
                        <Clock className="w-3.5 h-3.5 mr-1" />
                        <p className="text-xs font-semibold uppercase">En Aeropuerto</p>
                      </div>
                      <p className="font-bold text-slate-800 text-sm">{flight.outbound.airportTime}</p>
                    </div>
                  </div>
                </div>

                {/* Sección de Regreso */}
                <div className={`rounded-xl p-5 border ${flight.theme.border} ${flight.theme.light}`}>
                  <div className="flex items-center mb-4 pb-2 border-b border-white/50">
                    <PlaneLanding className={`w-5 h-5 mr-2 ${flight.theme.text}`} />
                    <h3 className={`text-lg font-bold ${flight.theme.text}`}>{flight.inbound.title}</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-white/80 rounded-lg p-3 shadow-sm">
                      <p className="text-xs text-slate-500 font-semibold uppercase mb-1">Fecha de Regreso</p>
                      <p className="font-bold text-slate-800 text-sm md:text-base">{flight.inbound.date}</p>
                    </div>
                    <div className="bg-white/80 rounded-lg p-3 shadow-sm flex flex-col justify-center">
                      <div className="flex items-center text-slate-600 mb-1">
                        <CalendarCheck className="w-3.5 h-3.5 mr-1" />
                        <p className="text-xs font-semibold uppercase">Check-in</p>
                      </div>
                      <p className="font-bold text-slate-800 text-sm">{flight.inbound.checkIn}</p>
                    </div>
                    <div className="bg-white/80 rounded-lg p-3 shadow-sm flex flex-col justify-center border-l-2 border-l-orange-400">
                      <div className="flex items-center text-slate-600 mb-1">
                        <Clock className="w-3.5 h-3.5 mr-1" />
                        <p className="text-xs font-semibold uppercase">En Aeropuerto</p>
                      </div>
                      <p className="font-bold text-slate-800 text-sm">{flight.inbound.airportTime}</p>
                    </div>
                  </div>
                </div>

              </div>
              
              {/* Footer de la tarjeta con recordatorio */}
              <div className="bg-slate-50 p-4 border-t border-slate-100 text-center">
                <p className="text-xs text-slate-500 flex items-center justify-center">
                  <span className="w-2 h-2 rounded-full bg-orange-400 mr-2 animate-pulse"></span>
                  Recuerda realizar el check-in en las fechas indicadas.
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}