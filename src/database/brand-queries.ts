import { getDatabase } from './database';

// #region Tipos
export interface Brand {
  id: number;
  name: string;
}
// #endregion

// #region Consultar marcas
export async function getBrands(): Promise<Brand[]> {
  const database = await getDatabase();

  return database.getAllAsync<Brand>(
    'SELECT id, name FROM brands ORDER BY name ASC'
  );
}
// #endregion

// #region Agregar marca
export async function addBrand(name: string): Promise<number> {
  const database = await getDatabase();

  const normalizedName = name.trim();

  if (!normalizedName) {
    throw new Error('El nombre de la marca es obligatorio.');
  }

  // Evitar registrar marcas duplicadas por diferencias de mayúsculas
  // o espacios al principio y al final del nombre.
  const existingBrand = await database.getFirstAsync<Brand>(
    `SELECT id, name
     FROM brands
     WHERE LOWER(TRIM(name)) = LOWER(?)`,
    normalizedName
  );

  if (existingBrand) {
    return existingBrand.id;
  }

  const result = await database.runAsync(
    'INSERT INTO brands (name) VALUES (?)',
    normalizedName
  );

  return result.lastInsertRowId;
}
// #endregion
