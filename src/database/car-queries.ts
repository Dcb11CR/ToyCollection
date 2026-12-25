import { getDatabase } from './database';

// #region Tipos
export interface Car {
  id: number;
  barcode: string | null;
  name: string;
  brandId: number;
  year: number | null;
  description: string | null;
  imageUri: string | null;
  quantity: number;
  createdAt: string;
}

export interface NewCar {
  barcode?: string | null;
  name: string;
  brandId: number;
  year?: number | null;
  description?: string | null;
  imageUri?: string | null;
  quantity?: number;
}
// #endregion

// #region Registrar modelo
export async function addCar(car: NewCar): Promise<number> {
  const database = await getDatabase();

  const name = car.name.trim();
  const quantity = car.quantity ?? 1;

  if (!name) {
    throw new Error('El nombre del modelo es obligatorio.');
  }

  if (!Number.isInteger(car.brandId) || car.brandId <= 0) {
    throw new Error('La marca seleccionada no es válida.');
  }

  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error('La cantidad debe ser un número entero mayor que cero.');
  }

  const result = await database.runAsync(
    `INSERT INTO cars (
      barcode,
      name,
      brandId,
      year,
      description,
      imageUri,
      quantity
    ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    car.barcode?.trim() || null,
    name,
    car.brandId,
    car.year ?? null,
    car.description?.trim() || null,
    car.imageUri ?? null,
    quantity
  );

  return result.lastInsertRowId;
}
// #endregion

// #region Consultar modelos
export async function getCars(): Promise<Car[]> {
  const database = await getDatabase();

  return database.getAllAsync<Car>(
    'SELECT * FROM cars ORDER BY name ASC'
  );
}
// #endregion

// #region Consultar modelo por ID
export async function getCarById(id: number): Promise<Car | null> {
  const database = await getDatabase();

  return database.getFirstAsync<Car>(
    'SELECT * FROM cars WHERE id = ?',
    id
  );
}
// #endregion

// #region Buscar modelo por código de barras
export async function getCarByBarcode(
  barcode: string
): Promise<Car | null> {
  const database = await getDatabase();

  const normalizedBarcode = barcode.trim();

  if (!normalizedBarcode) {
    return null;
  }

  return database.getFirstAsync<Car>(
    'SELECT * FROM cars WHERE barcode = ?',
    normalizedBarcode
  );
}
// #endregion

// #region Actualizar cantidad
export async function updateCarQuantity(
  id: number,
  quantity: number
): Promise<void> {
  const database = await getDatabase();

  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error('La cantidad debe ser un número entero mayor que cero.');
  }

  await database.runAsync(
    'UPDATE cars SET quantity = ? WHERE id = ?',
    quantity,
    id
  );
}
// #endregion

// #region Eliminar modelo
export async function deleteCar(id: number): Promise<void> {
  const database = await getDatabase();

  await database.runAsync(
    'DELETE FROM cars WHERE id = ?',
    id
  );
}
// #endregion
