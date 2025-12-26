// src/components/CarreraSelector/CarreraDetail.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom'; // 1. Importante para cambiar de página
import type { Carrera } from '../../contexts/CarreraContext';
import { useCarrera } from '../../contexts/CarreraContext';
import { 
  Users, 
  Monitor, 
  ShieldCheck, 
  Activity,
  MoreVertical,
  ArrowRightCircle // Icono de flecha para indicar "Ir a"
} from 'lucide-react';

interface CarreraDetailProps {
  carrera: Carrera | null;
}

export const CarreraDetail = ({ carrera }: CarreraDetailProps) => {
  const navigate = useNavigate(); // 2. Hook de navegación
  const { loading } = useCarrera();

  // Función para ir al Dashboard
  const handleNavegar = () => {
    // Como la carrera ya está seleccionada en el Contexto,
    // solo necesitamos movernos a la ruta '/dashboard'
    navigate('/dashboard');
  };

  if (!carrera) {
    return (
      <div className="h-full flex items-center justify-center text-gray-500 bg-[#0d1117]">
        <div className="text-center">
          <Monitor className="w-12 h-12 mx-auto mb-3 opacity-20" />
          <p>Selecciona un nodo para ver detalles</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-[#0d1117] text-white">
      {/* Header del detalle */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-2xl font-bold text-white">{carrera.name}</h2>
              <span className={`px-2 py-0.5 rounded-full text-xs border ${
                carrera.status === 'Online' 
                  ? 'border-green-500/30 bg-green-500/10 text-green-400' 
                  : 'border-red-500/30 bg-red-500/10 text-red-400'
              }`}>
                {carrera.status}
              </span>
            </div>
            <p className="text-gray-400 text-sm">{carrera.category} • ID: {carrera.id}</p>
          </div>
          
          <button className="p-2 hover:bg-gray-800 rounded-lg transition-colors text-gray-400">
            <MoreVertical size={20} />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="bg-[#161b22] p-3 rounded-lg border border-gray-800">
            <div className="flex items-center gap-2 text-gray-400 mb-1">
              <Users size={14} />
              <span className="text-xs">Usuarios</span>
            </div>
            {/* Si pcCount no existe, mostramos 0 */}
            <span className="text-xl font-semibold">{carrera.pcCount || 0}</span>
          </div>
          
          <div className="bg-[#161b22] p-3 rounded-lg border border-gray-800">
            <div className="flex items-center gap-2 text-gray-400 mb-1">
              <Activity size={14} />
              <span className="text-xs">Actividad</span>
            </div>
            <span className="text-xl font-semibold text-green-400">OK</span>
          </div>
        </div>
      </div>

      {/* Body - Acciones */}
      <div className="p-6">
        <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          Acciones
        </h3>
        
        <div className="grid grid-cols-1 gap-3">
          {/* Botón Principal - GESTIONAR DASHBOARD */}
          <button 
            onClick={handleNavegar}
            className="flex items-center justify-between p-4 bg-white text-black rounded-lg hover:bg-gray-200 transition-all group shadow-lg shadow-white/5"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-md bg-black/10 text-black">
                <ArrowRightCircle size={24} />
              </div>
              <div className="text-left">
                <h4 className="font-bold text-lg">GESTIONAR DASHBOARD</h4>
                <p className="text-xs font-medium opacity-70">Monitorear equipos en tiempo real</p>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};