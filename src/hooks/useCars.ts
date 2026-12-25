import { useCallback, useEffect, useState } from 'react';

import {
  addCar as addCarQuery,
  deleteCar as deleteCarQuery,
  getCars,
  updateCarQuantity as updateCarQuantityQuery,
  type Car,
  type NewCar,
} from '@/database/car-queries';

// #region Hook de modelos
export function useCars() {
  // Estados de los modelos, carga y errores.
  const [cars, setCars] = useState<Car[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // #region Cargar modelos
  const refreshCars = useCallback(async (): Promise<void> => {
    try {
      // Indicar que se están cargando los modelos.
      setIsLoading(true);
      setError(null);

      // Consultar los modelos registrados en SQLite.
      const result = await getCars();

      // Actualizar la lista de modelos.
      setCars(result);
    } catch (error) {
      // Obtener un mensaje descriptivo si ocurre un error.
      const message =
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar los modelos.';

      setError(message);
      throw error;
    } finally {
      // Finalizar el estado de carga.
      setIsLoading(false);
    }
  }, []);
  // #endregion

  // #region Registrar modelo
  const addNewCar = useCallback(
    async (car: NewCar): Promise<number> => {
      // Registrar el modelo en SQLite.
      const id = await addCarQuery(car);

      // Actualizar la lista después del registro.
      await refreshCars();

      return id;
    },
    [refreshCars]
  );
  // #endregion

  // #region Actualizar cantidad
  const updateQuantity = useCallback(
    async (id: number, quantity: number): Promise<void> => {
      // Actualizar la cantidad del modelo en SQLite.
      await updateCarQuantityQuery(id, quantity);

      // Refrescar la lista para mostrar la cantidad actualizada.
      await refreshCars();
    },
    [refreshCars]
  );
  // #endregion

  // #region Eliminar modelo
  const removeCar = useCallback(
    async (id: number): Promise<void> => {
      // Eliminar el modelo de SQLite.
      await deleteCarQuery(id);

      // Actualizar la lista después de eliminarlo.
      await refreshCars();
    },
    [refreshCars]
  );
  // #endregion

  // #region Carga inicial
  useEffect(() => {
    // Consultar los modelos al utilizar el hook.
    refreshCars().catch(() => {});
  }, [refreshCars]);
  // #endregion

  // #region Valores y funciones del hook
  return {
    cars,
    isLoading,
    error,
    refreshCars,
    addNewCar,
    updateQuantity,
    removeCar,
  };
  // #endregion
}
// #endregion
