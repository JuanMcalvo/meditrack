# MediTrack

Aplicación móvil para el seguimiento de prácticas médicas de pacientes, desarrollada con React Native y Expo.

## Funcionalidades

- **Búsqueda por DNI** — Ingreso del número de documento para acceder a las prácticas del paciente
- **Listado de prácticas** — Vista de todas las prácticas médicas con estado visual (completada, pendiente, en progreso)
- **Detalle de práctica** — Información completa de cada práctica (médico, especialidad, diagnóstico, fecha)
- **Alta de nueva práctica** — Formulario con validación para cargar nuevas prácticas
- **Perfil del paciente** — Datos personales y dashboard de estadísticas de prácticas

## Screenshots

![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)
## Tecnologías

- **React Native** 0.76.9
- **Expo SDK** 52
- **TypeScript**
- **React Navigation** — Bottom Tabs + Native Stack
- **React Native Paper** — Componentes Material Design 3
- **Expo Router** — Enrutamiento basado en archivos
- **JSON Server** — API REST local para pacientes y prácticas

## Requisitos

- Node.js >= 18
- npm o yarn
- Expo Go (App) o emulador Android/iOS configurado

## Instalación

```bash
# Clonar el repositorio
git clone <URL_DEL_REPOSITORIO>

# Entrar al directorio del proyecto
cd meditrack

# Instalar dependencias de la app
npm install

# Instalar dependencias de la API local
cd server
npm install
cd ..
```

## Ejecución

La API local debe estar activa antes de iniciar la aplicación. Usá dos terminales.

### 1. Iniciar la API local

```bash
cd server
npm run dev
```

JSON Server quedará disponible en:

- `http://localhost:3001/pacientes`
- `http://localhost:3001/practicas`

### 2. Iniciar Expo en otra terminal

Desde la raíz de `meditrack`:

```bash
npx expo start
```

### En dispositivo físico
1. Instalar **Expo Go** desde Google Play Store o App Store
2. Crear un archivo `.env` en la raíz con la IP local de la computadora:

```env
EXPO_PUBLIC_API_URL=http://IP_DE_LA_COMPUTADORA:3001
```

3. Asegurarse de que el teléfono y la computadora estén en la misma red
4. Reiniciar Expo con `npx expo start --clear`
5. Escanear el código QR que se muestra en la terminal

### En emulador Android
```bash
npx expo start --android
```

### En emulador iOS (solo macOS)
```bash
npx expo start --ios
```

## Estructura del proyecto

```
meditrack/
├── app/
│   ├── _layout.tsx                 # Layout raíz (PaperProvider, StatusBar)
│   ├── navigation/
│   │   ├── TabNavigator.tsx        # Navegación por tabs (Prácticas, Perfil)
│   │   └── HomeStack.tsx           # Stack de pantallas principales
│   ├── screens/
│   │   ├── BuscarPacienteScreen.tsx # Búsqueda de paciente por DNI
│   │   ├── HomeScreen.tsx          # Listado de prácticas
│   │   ├── DetailsScreen.tsx       # Detalle de práctica médica
│   │   ├── AgregarPracticaScreen.tsx # Formulario de alta
│   │   └── ProfileScreen.tsx       # Perfil y estadísticas
│   ├── components/
│   │   ├── ScreenWrapper.tsx       # Wrapper común de pantalla
│   │   ├── PacienteDniCard.tsx     # Datos del paciente
│   │   └── PracticaCard.tsx        # Tarjeta de práctica
│   ├── constants/
│   │   └── api.ts                  # URLs de la API
│   ├── hooks/
│   │   ├── useBuscarPaciente.ts    # Consulta de paciente por DNI
│   │   └── usePracticas.ts         # Consulta de prácticas
│   ├── types/
│   │   └── navigation.ts           # Tipos de navegación y modelos
│   └── styles/
│       └── sharedStyles.ts         # Estilos compartidos y paleta de colores
├── server/
│   ├── db.json                     # Base de datos local
│   └── package.json                # Configuración de JSON Server
├── assets/
│   └── images/
├── app.json
├── package.json
└── tsconfig.json
```

## Modelo de datos

```typescript
interface PracticaMedica {
  id: number;
  pacienteId: number;
  fecha: string;
  medico: string;
  especialidad: string;
  diagnostico: string;
  estado: 'pendiente' | 'completada' | 'en_progreso';
}
```
