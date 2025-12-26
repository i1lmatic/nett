// src/components/CarreraSelector/CarreraList.tsx
import React from 'react';
import type { Carrera } from '../../contexts/CarreraContext'; // Importamos la interfaz
import { CarreraListItem } from './CarreraListItem'; 

// Definimos qué props espera recibir este componente
interface Props {
  carreras: Carrera[];
  selectedId: string | number | null;
  onSelect: (carrera: Carrera) => void;
}

export const CarreraList = ({ carreras, selectedId, onSelect }: Props) => {
  // Verificación de seguridad: Si carreras es null/undefined, mostramos array vacío
  const listaSegura = carreras || [];

  if (listaSegura.length === 0) {
    return <div className="text-gray-500 p-4 text-sm">No hay carreras disponibles.</div>;
  }

  return (
    <div className="flex flex-col gap-2 p-2 overflow-y-auto h-full">
      {listaSegura.map((carrera) => (
        <CarreraListItem 
          key={carrera.id}
          title={carrera.name} 
          category={carrera.category}
          active={selectedId === carrera.id}
          status={carrera.status}
          onClick={() => onSelect(carrera)}
        />
      ))}
    </div>
  );
};