import {
  openDatabaseAsync,
  type SQLiteDatabase,
} from 'expo-sqlite';

// #region Configuración
const DATABASE_NAME = 'toycollection.db';
// #endregion

// #region Marcas iniciales
const INITIAL_BRANDS = [
  'Hot Wheels',
  'Matchbox',
  'Majorette',
  'Tomica',
  'Bburago',
  'GreenLight',
  'Johnny Lightning',
  'Auto World',
  'Mini GT',
  'Tarmac Works',
  'Inno64',
  'Kaido House',
  'Pop Race',
  'Para64',
  'Schuco',
  'Norev',
  'Solido',
  'IXO Models',
  'Welly',
  'Maisto',
  'Jada Toys',
  'M2 Machines',
  'Racing Champions',
  'Corgi',
  'Oxford Diecast',
  'AutoArt',
  'Kyosho',
  'Tamiya',
  'Minichamps',
  'Spark',
  'Biante',
  'GCD (Garage Collectibles Diecast)',
  'Time Micro',
  'Era Car',
  'Hobby Japan',
  'Tiny',
  'Peako',
  'Almost Real',
  'LCD Models',
  'GT Spirit',
  'Alloy'
];
// #endregion

// #region Inicialización de la base de datos
let databasePromise: Promise<SQLiteDatabase> | null = null;

async function initializeDatabase(): Promise<SQLiteDatabase> {
  const database = await openDatabaseAsync(DATABASE_NAME);

  // Habilitar las relaciones entre tablas.
  await database.execAsync(`
    PRAGMA foreign_keys = ON;

    -- Tabla de marcas
    CREATE TABLE IF NOT EXISTS brands (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );

    -- Tabla de modelos de carros
    CREATE TABLE IF NOT EXISTS cars (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      barcode TEXT,
      name TEXT NOT NULL,
      brandId INTEGER NOT NULL,
      year INTEGER,
      description TEXT,
      imageUri TEXT,
      quantity INTEGER NOT NULL DEFAULT 1
        CHECK (quantity > 0),
      createdAt TEXT NOT NULL DEFAULT (
        strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
      ),

      FOREIGN KEY (brandId)
        REFERENCES brands(id)
    );
  `);

  // Precargar marcas sin duplicarlas.
  for (const brand of INITIAL_BRANDS) {
    await database.runAsync(
      'INSERT OR IGNORE INTO brands (name) VALUES (?)',
      brand
    );
  }

  return database;
}
// #endregion

// #region Acceso a la base de datos
export function getDatabase(): Promise<SQLiteDatabase> {
  if (!databasePromise) {
    databasePromise = initializeDatabase().catch((error) => {
      databasePromise = null;
      throw error;
    });
  }

  return databasePromise;
}
// #endregion
