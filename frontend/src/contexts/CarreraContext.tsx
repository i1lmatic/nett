// src/contexts/CarreraContext.tsx
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// 1. Definimos la forma de los datos (Interface)
// Asegúrate de que coincida con lo que necesita tu UI
export interface Carrera {
  id: string | number;
  name: string;      // Tu API devuelve "nombre", aquí lo mapeamos
  category: string;  // "Ingeniería", "Salud", etc.
  pcCount: number;   // Tu API devuelve "users" (o podemos simularlo)
  status: 'Online' | 'Offline' | 'Parcial'; 
}

interface CarreraContextType {
  carreras: Carrera[];
  loading: boolean;
  selectedCarrera: Carrera | null;
  selectCarrera: (carrera: Carrera) => void;
  refreshCarreras: () => void; // Para recargar manualmente
}

const CarreraContext = createContext<CarreraContextType | undefined>(undefined);

export const CarreraProvider = ({ children }: { children: ReactNode }) => {
  const [carreras, setCarreras] = useState<Carrera[]>([]);
  const [selectedCarrera, setSelectedCarrera] = useState<Carrera | null>(null);
  const [loading, setLoading] = useState(true);

  // 2. Función para pedir datos al Backend (Python)
  const fetchCarreras = async () => {
    setLoading(true);
    try {
      // Ajusta la IP si no es localhost
      const response = await fetch('http://localhost:4000/api/carreras'); 
      const data = await response.json();

      // 3. Mapeo: Backend (Python/LDAP) -> Frontend (React)
      // Python te da: { id, nombre, users, status }
      // Tu Front quiere: { id, name, category, pcCount, status }
      const carrerasFormateadas = data.map((item: any) => ({
        id: item.id,
        name: item.nombre,
        // Lógica simple para categoría basada en el nombre
        category: item.nombre.toLowerCase().includes('ingenieria') ? 'Ingeniería' : 'General',
        pcCount: item.users, // Usamos la cantidad de usuarios del LDAP
        status: 'Online' // O mapear el status que venga del back
      }));

      setCarreras(carrerasFormateadas);
      
      // Seleccionar la primera por defecto si no hay ninguna seleccionada
      if (!selectedCarrera && carrerasFormateadas.length > 0) {
        setSelectedCarrera(carrerasFormateadas[0]);
      }

    } catch (error) {
      console.error("Error conectando con el backend:", error);
      // Opcional: Cargar mockData si falla el backend para que no se vea vacío
    } finally {
      setLoading(false);
    }
  };

  // 4. Cargar al iniciar
  useEffect(() => {
    fetchCarreras();
  }, []);

  const selectCarrera = (carrera: Carrera) => {
    setSelectedCarrera(carrera);
  };

  return (
    <CarreraContext.Provider value={{ 
      carreras, 
      loading, 
      selectedCarrera, 
      selectCarrera,
      refreshCarreras: fetchCarreras 
    }}>
      {children}
    </CarreraContext.Provider>
  );
};

export const useCarrera = () => {
  const context = useContext(CarreraContext);
  if (!context) {
    throw new Error('useCarrera debe usarse dentro de un CarreraProvider');
  }
  return context;
};