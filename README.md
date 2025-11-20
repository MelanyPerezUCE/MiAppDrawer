# MiAppDrawer - Aplicación React Native con Expo

Una aplicación móvil desarrollada con **Expo** y **React Native** que implementa navegación por **Drawer** (cajón lateral).

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 16 o superior): [Descargar](https://nodejs.org/)
- **npm** 
- **Android Studio** (opcional, para emulador Android): [Descargar](https://developer.android.com/studio)
- **Xcode** (opcional, solo macOS, para emulador iOS): [Descargar](https://developer.apple.com/xcode/)


## 🎯 Comandos Disponibles

### Iniciar la aplicación en desarrollo

```bash
npx expo start
```

Este comando inicia el servidor de desarrollo de Expo. Verás un código QR que puedes escanear con:
- **Expo Go** (aplicación móvil disponible en App Store y Google Play)
- Emulador de Android
- Simulador de iOS (macOS)

### Iniciar en Android

```bash
npm run android
```

Requiere tener Android Studio configurado.

### Iniciar en iOS

```bash
npm run ios
```

Solo disponible en macOS con Xcode instalado.

### Iniciar en Web

```bash
npm run web
```

Abre la aplicación en el navegador.


## 📂 Estructura del Proyecto

```
MiAppDrawer/
├── app/                          # Pantallas principales (file-based routing)
│   ├── _layout.tsx              # Layout raíz con Drawer
│   ├── modal.tsx                # Pantalla modal
│   ├── (tabs)/                  # Grupo de pestañas
│   │   ├── index.tsx            # Pantalla Home
│   │   ├── explore.tsx          # Pantalla Explore
│   │   └── _layout.tsx          # Configuración de Tabs
│   └── drawer/                  # Pantallas del cajón
│       ├── home.tsx             # Home Drawer
│       └── profile.tsx          # Profile Drawer
├── components/                   # Componentes reutilizables
│   ├── themed-text.tsx          # Texto temático
│   ├── themed-view.tsx          # Vista temática
│   ├── parallax-scroll-view.tsx # Scroll con paralaje
│   ├── haptic-tab.tsx           # Pestaña con retroalimentación háptica
│   ├── external-link.tsx        # Enlace externo
│   ├── hello-wave.tsx           # Animación de onda
│   └── ui/                      # Componentes UI
│       ├── icon-symbol.tsx      # Iconos (Android/Web)
│       ├── icon-symbol.ios.tsx  # Iconos (iOS)
│       └── collapsible.tsx      # Componente colapsible
├── hooks/                        # Hooks personalizados
│   ├── use-color-scheme.ts      # Esquema de colores
│   ├── use-color-scheme.web.ts  # Esquema de colores (Web)
│   └── use-theme-color.ts       # Color de tema
├── constants/                    # Constantes
│   └── theme.ts                 # Temas y tipografías
├── assets/                       # Imágenes y recursos
├── app.json                      # Configuración de Expo
├── package.json                  # Dependencias del proyecto
├── tsconfig.json                 # Configuración de TypeScript
└── README.md                     # Este archivo
```

## 🎨 Características Principales

- ✅ **Navegación por Drawer** - Menú lateral deslizable
- ✅ **Navegación por Tabs** - Pestañas inferiores
- ✅ **Modo Claro/Oscuro** - Soporte completo para temas
- ✅ **Animaciones** - Efectos visuales con React Native Reanimated
- ✅ **TypeScript** - Código tipado y seguro
- ✅ **Responsive** - Compatible con móviles, tablets y web
- ✅ **Iconos nativos** - SF Symbols (iOS) y Material Icons (Android/Web)

## 🛠️ Tecnologías Utilizadas

- **React Native** 0.81.5
- **Expo** 54.0.25
- **React** 19.1.0
- **TypeScript** 5.9.2
- **React Navigation** 7.x
- **React Native Reanimated** 4.1.1
- **Expo Router** 6.0.15

## 📱 Testing en Diferentes Plataformas

### Con Expo Go (Más rápido)

1. Descarga **Expo Go** en tu dispositivo móvil
2. Ejecuta `npx expo start`
3. Escanea el código QR con la cámara o Expo Go

### Con Emulador Android

1. Instala **Android Studio**
2. Configura un emulador virtual
3. Ejecuta `npm run android`

### Con Simulador iOS (macOS)

1. Instala **Xcode**
2. Ejecuta `npm run ios`


## 🐛 Solución de Problemas

### Puerto ya en uso

```bash
expo start --tunnel
```

### Limpiar caché de Expo

```bash
expo start --clear
```

