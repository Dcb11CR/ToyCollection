# 🚗 Toy Collection

Aplicación móvil para administrar y organizar una colección personal de carros de juguete mediante códigos de barras, fotografías y un inventario digital.

## 📖 Descripción

**Toy Collection**, cuyo nombre visible en Android será **Coleccionador de Carros**, es un proyecto personal desarrollado para facilitar el registro, consulta y organización de vehículos en miniatura de diferentes marcas, como Hot Wheels, Matchbox, Majorette, Tomica, entre otras.

La aplicación permitirá escanear el código de barras de un producto para comprobar si ya forma parte de la colección. También permitirá registrar nuevos modelos, almacenar fotografías y consultar toda la información desde el celular.

El objetivo es disponer de un inventario práctico, organizado y accesible, sin depender de una conexión a Internet.

## ✨ Funcionalidades

### Implementadas

- <span style="color: #2ECC71;">✔</span> Interfaz móvil para Android.
- <span style="color: #2ECC71;">✔</span> Navegación entre Inicio, Colección y Escanear.
- <span style="color: #2ECC71;">✔</span> Pantalla de Ajustes.
- <span style="color: #2ECC71;">✔</span> Tema claro, oscuro y automático.
- <span style="color: #2ECC71;">✔</span> Guardado de la preferencia del tema seleccionado.

### Pendientes de implementación

- [ ] Base de datos local con SQLite.
- [ ] Escaneo de códigos de barras.
- [ ] Verificación de carros registrados.
- [ ] Registro de nuevos modelos.
- [ ] Administración de diferentes marcas.
- [ ] Almacenamiento local de fotografías.
- [ ] Inventario visual de la colección.
- [ ] Búsqueda y filtrado de vehículos.
- [ ] Control de unidades repetidas.
- [ ] Estadísticas de la colección.
- [ ] Exportación y restauración de respaldos.

## 🛠️ Tecnologías

| Tecnología | Utilización |
|---|---|
| React Native | Desarrollo de la aplicación móvil. |
| Expo | Entorno y herramientas de desarrollo. |
| TypeScript | Lenguaje de programación. |
| Expo Router | Navegación entre pantallas. |
| Expo Symbols | Iconografía de la aplicación. |
| AsyncStorage | Persistencia de preferencias de configuración. |
| Expo SQLite | Base de datos local prevista para el inventario. |
| Expo Camera | Escaneo de códigos de barras previsto. |
| Expo FileSystem | Administración local de fotografías prevista. |

## 🏗️ Arquitectura

La aplicación seguirá una arquitectura local (*Local-First*).

La información de la colección se almacenará directamente en el dispositivo Android mediante SQLite. Las fotografías se conservarán en el almacenamiento local de la aplicación.

No se utilizará un servidor, API o base de datos en la nube para las funcionalidades principales.

Cada instalación tendrá su propia colección independiente. No existirá sincronización automática entre dispositivos.

La transferencia de información entre dispositivos se realizará únicamente mediante copias de seguridad, cuando esta funcionalidad esté implementada.

## 📱 Plataforma

- Sistema operativo: Android.
- Tipo de aplicación: Aplicación móvil desarrollada con React Native.
- Entorno de desarrollo: Expo.
- Lenguaje: TypeScript.
- Conectividad: Funcionamiento sin conexión a Internet.
- Distribución prevista: Archivo APK.

## 🎨 Diseño e interfaz

La aplicación cuenta con dos temas visuales:

- **Claro:** interfaz con fondos claros y acentos cálidos.
- **Oscuro:** interfaz con fondos oscuros y detalles en tonos cobre y dorado.

También dispone de un modo automático que adapta la apariencia a la configuración del dispositivo.

La navegación principal está organizada en tres secciones:

1. **Inicio:** pantalla principal de la aplicación.
2. **Colección:** consulta del inventario personal.
3. **Escanear:** acceso a las opciones de verificación y registro de carros.

La pantalla de Ajustes permite seleccionar la apariencia de la aplicación.

## 📂 Estructura del proyecto

```text
ToyCollection/
├── assets/
│   └── images/
├── src/
│   ├── app/
│   │   ├── (tabs)/
│   │   │   ├── index.tsx
│   │   │   ├── collection.tsx
│   │   │   ├── scanner.tsx
│   │   │   └── settings.tsx
│   │   └── _layout.tsx
│   ├── components/
│   ├── constants/
│   └── contexts/
├── app.json
├── package.json
├── tsconfig.json
└── README.md
```

### Descripción de los directorios

| Directorio | Responsabilidad |
|---|---|
| `assets/` | Recursos gráficos y elementos visuales de la aplicación. |
| `src/app/` | Pantallas y configuración de navegación mediante Expo Router. |
| `src/app/(tabs)/` | Pantallas principales de la aplicación. |
| `src/components/` | Componentes reutilizables de la interfaz. |
| `src/constants/` | Constantes y configuración visual, como los temas y estilos. |
| `src/contexts/` | Contextos globales para compartir estados y configuraciones. |

## 🚀 Desarrollo

El proyecto se desarrollará progresivamente, implementando y comprobando cada funcionalidad antes de continuar con la siguiente etapa.

### Etapas de desarrollo

1. Preparación del entorno y creación del proyecto.
2. Diseño de la interfaz y navegación.
3. Implementación del sistema de temas.
4. Implementación de la base de datos local con SQLite.
5. Registro y administración de marcas y modelos.
6. Administración de fotografías.
7. Implementación del escáner de códigos de barras.
8. Verificación de productos y detección de repetidos.
9. Inventario y estadísticas.
10. Respaldo y restauración de datos.
11. Pruebas y generación de la aplicación APK.

## 🔒 Almacenamiento y privacidad

La colección será privada y permanecerá almacenada en el dispositivo.

- No será necesario crear una cuenta.
- Los datos no se enviarán automáticamente a servidores externos.
- Las fotografías permanecerán en el almacenamiento local.
- Cada instalación tendrá una colección independiente.
- Las copias de seguridad serán manuales.

El funcionamiento principal de la aplicación no dependerá de una conexión a Internet.

## 📌 Estado del proyecto

**En desarrollo.**

Actualmente se encuentran implementadas la interfaz principal, la navegación entre pantallas y la configuración de los temas visuales.

La siguiente etapa contempla la implementación de SQLite para comenzar a desarrollar el almacenamiento y la administración de la colección.

---

Desarrollado como proyecto personal.