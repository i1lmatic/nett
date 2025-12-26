import React from 'react';
import { 
  Cpu, 
  Activity, 
  Scale, 
  BookOpen, 
  Monitor, 
  Wrench,
  Folder, // Icono por defecto
  AlertCircle
} from 'lucide-react';

interface CarreraListItemProps {
  title: string;
  category: string;
  active?: boolean;
  status?: 'Online' | 'Offline' | 'Parcial';
  onClick?: () => void;
}

// 1. Definimos la configuración visual para cada categoría
// Usamos 'any' en el objeto para permitir indexación dinámica
const CATEGORY_CONFIG: Record<string, { icon: any, color: string, bgColor: string }> = {
  'Ingeniería': { 
    icon: Cpu, 
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10'
  },
  'Salud': { 
    icon: Activity, 
    color: 'text-rose-400',
    bgColor: 'bg-rose-400/10'
  },
  'Sociales': { 
    icon: Scale, 
    color: 'text-amber-400',
    bgColor: 'bg-amber-400/10'
  },
  // 2. IMPORTANTE: Definimos 'General' que es lo que manda tu Backend por defecto
  'General': {
    icon: Folder,
    color: 'text-gray-400',
    bgColor: 'bg-gray-400/10'
  }
};

// Configuración por defecto por si llega una categoría desconocida
const DEFAULT_CONFIG = {
  icon: BookOpen,
  color: 'text-purple-400',
  bgColor: 'bg-purple-400/10'
};

export const CarreraListItem = ({ 
  title, 
  category, 
  active, 
  status = 'Online', 
  onClick 
}: CarreraListItemProps) => {
  
  // 3. LA SOLUCIÓN AL ERROR:
  // Intentamos buscar la categoría, si no existe, usamos DEFAULT_CONFIG
  // Esto evita el "Cannot read properties of undefined (reading 'icon')"
  const config = CATEGORY_CONFIG[category] || DEFAULT_CONFIG;
  
  const Icon = config.icon;

  return (
    <div
      onClick={onClick}
      className={`
        w-full p-3 rounded-lg cursor-pointer transition-all duration-200 border
        flex items-center gap-3 group relative
        ${active 
          ? 'bg-[#1c2128] border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.15)]' 
          : 'bg-transparent border-transparent hover:bg-[#161b22] hover:border-gray-800'
        }
      `}
    >
      {/* Icono con fondo dinámico */}
      <div className={`p-2 rounded-md ${config.bgColor} transition-colors`}>
        <Icon className={`w-5 h-5 ${config.color}`} />
      </div>

      <div className="flex-1 min-w-0 flex flex-col items-start">
        {/* Título de la carrera */}
        <span className={`text-sm font-medium truncate w-full ${active ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
          {title}
        </span>
        
        {/* Categoría y Estado */}
        <div className="flex items-center gap-2 mt-0.5">
          <span className="text-xs text-gray-500">{category}</span>
          
          {/* Indicador de estado pequeño */}
          <span className={`flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full border ${
            status === 'Online' 
              ? 'border-green-500/20 bg-green-500/10 text-green-400' 
              : 'border-red-500/20 bg-red-500/10 text-red-400'
          }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${status === 'Online' ? 'bg-green-400' : 'bg-red-400'}`} />
            {status}
          </span>
        </div>
      </div>

      {/* Indicador de activo (barra lateral azul) */}
      {active && (
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-r-full shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
      )}
    </div>
  );
};