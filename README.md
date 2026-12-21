# 🚗 Toy Collection

Aplicación móvil para administrar y organizar una colección personal de carros de juguete mediante códigos de barras, fotografías y un inventario digital.

## 📖 Descripción

**Toy Collection** es un proyecto personal desarrollado para facilitar el registro, consulta y organización de vehículos en miniatura de diferentes marcas, como Hot Wheels, Matchbox, Majorette, Tomica, entre otras.

La aplicación permitirá escanear el código de barras de un producto para comprobar si ya forma parte de la colección. También permitirá registrar nuevos modelos, almacenar fotografías y consultar toda la información desde el celular.

El objetivo es disponer de un inventario práctico, organizado y accesible sin depender de una conexión a Internet.

## ✨ Funcionalidades previstas

- [ ] Escaneo de códigos de barras.
- [ ] Detección de carros ya registrados.
- [ ] Registro de nuevos modelos.
- [ ] Administración de diferentes marcas.
- [ ] Almacenamiento de fotografías.
- [ ] Inventario visual de la colección.
- [ ] Búsqueda y filtrado de vehículos.
- [ ] Control de unidades repetidas.
- [ ] Estadísticas de la colección.
- [ ] Exportación y restauración de respaldos.

## 🛠️ Tecnologías

| Tecnología      | Utilización                           |
| --------------- | ------------------------------------- |
| React Native    | Desarrollo de la aplicación móvil.    |
| Expo            | Entorno y herramientas de desarrollo. |
| TypeScript      | Lenguaje de programación.             |
| Expo Router     | Navegación entre pantallas.           |
| Expo Camera     | Escaneo de códigos de barras.         |
| Expo SQLite     | Base de datos local.                  |
| Expo FileSystem | Administración de fotografías.        |

## 🏗️ Arquitectura

La aplicación utilizará una arquitectura local (*Local-First*).

La información se almacenará directamente en el dispositivo Android mediante SQLite. Las fotografías se conservarán en el almacenamiento local de la aplicación.

No será necesario disponer de un servidor, API o base de datos en la nube.

## 📱 Plataforma

- Sistema operativo: Android.
- Tipo de aplicación: Aplicación móvil nativa mediante React Native.
- Conectividad: Funcionamiento sin conexión a Internet.
- Distribución prevista: Archivo APK.

## 📂 Estructura del proyecto

La estructura de carpetas se definirá durante el desarrollo y se actualizará en este documento conforme se incorporen los componentes de la aplicación.

## 🚀 Desarrollo

El proyecto se desarrollará progresivamente, implementando y comprobando cada funcionalidad antes de continuar con la siguiente etapa.

### Etapas previstas

1. Preparación del entorno y creación del proyecto.
2. Diseño de la interfaz y navegación.
3. Implementación de la base de datos.
4. Registro de marcas y modelos.
5. Administración de fotografías.
6. Implementación del escáner.
7. Detección de productos repetidos.
8. Inventario y estadísticas.
9. Respaldo y restauración.
10. Pruebas y generación de la aplicación APK.

## 🔒 Almacenamiento y privacidad

La información de la colección se almacenará localmente en el dispositivo.

No se requiere crear una cuenta ni registrar información en servicios externos para utilizar las funcionalidades principales.

Se implementará un mecanismo de respaldo para facilitar la conservación y recuperación de los datos.

## 📌 Estado del proyecto

**En desarrollo.**

Este repositorio corresponde a un proyecto personal y su implementación se realizará por etapas.

---

Desarrollado como proyecto personal.

