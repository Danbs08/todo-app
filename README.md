# Todo App — Ionic + Angular

Aplicación To-Do List desarrollada con Ionic 7 y Angular como prueba técnica Fullstack.

## Funcionalidades
- Agregar, completar y eliminar tareas (swipe izquierda)
- Categorizar tareas: Personal, Trabajo, Compras, Salud, Otro
- Filtrado por categoría
- Almacenamiento local con @ionic/storage-angular
- Feature flags con Firebase Remote Config
- Estadísticas de tareas pendientes/completadas
- Tab de tareas completadas
- Tab de información de la app

## Tecnologías
- Ionic 7 + Angular 17
- Firebase Remote Config (feature flags)
- @ionic/storage-angular (persistencia local)
- Cordova (configuración Android/iOS)

## Instalación y ejecución
```bash
npm install
ionic serve
```

## Compilar Android
```bash
ionic cordova platform add android
ionic cordova build android --prod
```

## Compilar iOS (requiere Mac con Xcode)
```bash
ionic cordova platform add ios
ionic cordova build ios --prod
```

## Feature Flags (Firebase Remote Config)
| Flag | Tipo | Descripción |
|------|------|-------------|
| show_priority_feature | boolean | Muestra toggle de prioridad en formulario |
| show_statistics | boolean | Muestra tarjetas de estadísticas |

## Optimizaciones aplicadas
- trackBy en ngFor para evitar re-renders innecesarios
- BehaviorSubject para manejo reactivo del estado
- Lazy loading de módulos por tab
- Storage asíncrono para no bloquear el hilo principal
- OnDestroy con unsubscribe para evitar memory leaks

## Desafíos técnicos
- Compatibilidad entre Standalone Components y NgModules en Ionic 7
- Integración de Firebase Remote Config en app híbrida
- Persistencia de datos offline con Ionic Storage

## Nota sobre compilación iOS
El archivo IPA no pudo generarse debido a limitaciones de compatibilidad
entre macOS Ventura 13.7 y la versión actual de Xcode (requiere macOS 26.2).
La configuración Cordova está lista para compilar en un entorno actualizado.

## Autor
Daniel Blanco
