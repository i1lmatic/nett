// src/components/CarreraSelector/CarreraSelector.tsx
import { useState, useMemo, useEffect } from 'react';
import { useCarrera } from '../../contexts/CarreraContext';
import type { Carrera } from '../../contexts/CarreraContext';
import { CarreraList } from './CarreraList';
import { CarreraDetail } from './CarreraDetail';
import { FacultyFilter } from './FacultyFilter'; // Asumo que este componente existe

export function CarreraSelector() {
  // 1. CORRECCIÓN: Usamos los nombres reales del Contexto nuevo
  const { carreras, loading, selectedCarrera, selectCarrera } = useCarrera();
  
  // Simulamos isRestricted (puedes conectarlo a tu AuthContext luego)
  const isRestricted = false; 

  const [selectedFaculty, setSelectedFaculty] = useState<string>('todas');

  // 2. CORRECCIÓN: Filtrado seguro
  const filteredCarreras = useMemo(() => {
    if (!carreras) return []; // Protección contra undefined
    
    if (isRestricted) {
      return carreras;
    }
    if (selectedFaculty === 'todas') {
      return carreras;
    }
    // Filtramos por category (que es lo que viene del Python)
    return carreras.filter((c) => c.category === selectedFaculty);
  }, [selectedFaculty, carreras, isRestricted]);

  const totalCarreras = filteredCarreras.length;

  if (loading) {
    return <div className="p-10 text-white">Cargando datos del sistema...</div>;
  }

  return (
    <div className="bg-black h-full">
      <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6 h-[calc(100vh-100px)]">
        
        {/* --- PANEL IZQUIERDO --- */}
        <div className="flex flex-col bg-[#0d1117] border border-gray-800 rounded-lg overflow-hidden h-full">
          
          {/* Header del Panel */}
          <div className="flex-shrink-0 p-4 border-b border-gray-800 bg-[#161b22]">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                {isRestricted ? 'Tu Carrera' : 'Nodos (LDAP)'}
              </h2>
              <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded-full">
                {totalCarreras}
              </span>
            </div>
            
            {/* Filtros */}
            {!isRestricted && (
               // Asegúrate de que FacultyFilter acepte strings simples
               <FacultyFilter
                 selected={selectedFaculty}
                 onSelect={(val: any) => setSelectedFaculty(val)} 
               />
            )}
          </div>

          {/* Lista (Ahora recibe props correctamente) */}
          <div className="flex-1 overflow-hidden">
            <CarreraList
              carreras={filteredCarreras}
              selectedId={selectedCarrera?.id ?? null}
              onSelect={selectCarrera}
            />
          </div>
        </div>

        {/* --- PANEL DERECHO --- */}
        <div className="h-full overflow-hidden bg-[#0d1117] border border-gray-800 rounded-lg">
          <CarreraDetail carrera={selectedCarrera} />
        </div>

      </div>
    </div>
  );
}