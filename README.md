# MediTrack

Aplicación móvil para el seguimiento de prácticas médicas de pacientes, desarrollada con React Native y Expo. Es un modelo de prueba: no busca cubrir el circuito completo de una obra social o un centro médico. El flujo que tiene hoy sirve de base para ese tipo de gestión. 

## Funcionalidades

- **Secretario** — Al abrir la app pide el nombre y lo guarda en el celular
- **Pacientes** — Lista de todos los pacientes, con filtro por DNI, para entrar a sus prácticas
- **Listado de prácticas** — Vista de todas las prácticas médicas con estado visual (completada, pendiente, en progreso)
- **Detalle de práctica** — Información completa de cada práctica (práctica realizada, médico, especialidad, diagnóstico, fecha)
- **Alta de nueva práctica** — Formulario con validación para cargar nuevas prácticas
- **Perfil del secretario** — Nombre guardado en el celular y botón para cerrar la sesión
- **Documentación con cámara** — Foto opcional al dar de alta una práctica
- **Tema claro y oscuro** — Paleta propia, cambiable desde el perfil y recordada en el celular

## Tema

La paleta vive en `app/constants/theme.ts` (`lightColors` y `darkColors`). `ThemeContext` guarda el modo y `getPaperTheme` arma un `MD3Theme` para React Native Paper, incluidos los roles `primaryContainer` y `secondaryContainer` que usan los botones tonales y los `SegmentedButtons`.

El verde de marca es `#08924B` (claro) y `#84C74C` (oscuro). El secundario es azul. El aviso (`warning`) es ámbar, distinto del azul. El badge "Completada" usa verde oscuro (`#016129`) para que el texto blanco del `Badge` de Paper se lea.

**Modo claro**

![Listado en modo claro](imagenes/ModoClaro.png)

**Modo oscuro**

![Listado en modo oscuro](imagenes/ModoOscuro.png)

## Persistencia

- **Firestore** guarda pacientes y prácticas. La búsqueda por DNI lee la colección `pacientes`. El listado de prácticas se suscribe con `onSnapshot` a `practicas` de ese paciente, y el alta usa `addDoc`. La primera vez, si `pacientes` está vacía, la app copia los datos de `server/db.json`. La conexión está en `config/firebase.ts` y las claves en `.env` (`EXPO_PUBLIC_FIREBASE_*`), que no se sube a git.
- **AsyncStorage** guarda en el celular el modo de tema (`@meditrack:theme`) y el nombre del secretario (`@meditrack:secretario`).

En Firestore las reglas tienen que permitir leer y escribir `pacientes` y `practicas`.

## Cámara y permisos

Al tocar **Tomar foto** en el alta de una práctica:

1. Si el permiso no está concedido, el sistema lo pide (`useCameraPermissions`).
2. Si el usuario lo niega y todavía se puede volver a preguntar, la pantalla ofrece **Solicitar permiso**.
3. Si lo niega de forma permanente, ofrece **Abrir ajustes**.
4. Al volver a la app, `useCamara` escucha `AppState` y vuelve a leer el permiso, así el botón de la cámara aparece sin reiniciar.
5. La captura se copia de la caché de Expo Go a `documentDirectory/fotos`. En Firestore se guarda esa ruta. La práctica se puede guardar sin foto.

iOS declara `NSCameraUsageDescription`. Android pide el permiso `CAMERA` desde el plugin `expo-camera` en `app.json`.

## Screenshots

Las capturas están en `imagenes/`.

![Nombre del secretario](imagenes/Captura%201.png)

![Listado de prácticas](imagenes/Captura%202.png)

![Búsqueda por DNI](imagenes/Captura%203.png)

![Alta de práctica](imagenes/captura%204.png)

![Perfil](imagenes/captura%205.png)

## Tecnologías

- **React Native** 0.76.9
- **Expo SDK** 52
- **TypeScript**
- **React Navigation** — Drawer, Bottom Tabs y Native Stack anidados
- **React Native Paper** — Componentes Material Design 3
- **Expo Router** — Enrutamiento basado en archivos
- **Firebase Firestore** — pacientes y prácticas en la nube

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
```

Copiá `.env.example` a `.env` y completá las claves del proyecto de Firebase. El archivo `.env` no se sube a git. 

## Ejecución

Pacientes y prácticas salen de Firebase. Si acabás de crear el `.env`, reiniciá Expo con la caché limpia.

### Iniciar Expo

Desde la raíz de `meditrack`:

```bash
npx expo start
```

### En dispositivo físico

1. Instalar **Expo Go** desde Google Play Store o App Store
2. Completar el `.env` con las claves de Firebase
3. Reiniciar Expo con `npx expo start --clear`
4. Escanear el código QR que se muestra en la terminal

### En emulador Android

```bash
npx expo start --android
```

### En emulador iOS (solo macOS)

```bash
npx expo start --ios
```

## Qué cubre cada tema de la cursada

- **Interfaz y estado.** Pantallas en `app/screens`, listas con `FlatList` y estado local en los formularios.
- **Navegación.** Drawer, tabs y stack, descritos arriba.
- **Estilos.** Tokens en `app/constants/theme.ts`, estilos comunes en `sharedStyles.ts` y modo claro/oscuro con Context.
- **Datos en la nube.** Firestore para pacientes y prácticas, con suscripción en vivo en el listado.
- **Datos en el celular.** AsyncStorage recuerda el tema. La foto de la práctica se copia a `documentDirectory`.
- **Hardware.** La cámara pide permiso, se puede abrir Ajustes y al volver se vuelve a leer el permiso.

## Navegación

El árbol es Drawer → Tabs → Stack.

- El **Drawer** se abre con el ícono de menú. Tiene Inicio y Acerca de.
- Las **Tabs** de Inicio son Prácticas y Perfil.
- El **Stack** de Prácticas es el nombre del secretario, la lista de pacientes, el listado de prácticas, el alta y el detalle. Cada pantalla recibe los parámetros tipados en `app/types/navigation.ts`.

## Build de Android

`eas.json` define el perfil `preview`, que genera un APK. Hace falta una cuenta de Expo:

```bash
npm install -g eas-cli
npx expo login
eas build --platform android --profile preview
```

Al terminar, EAS devuelve el link para descargar el APK e instalarlo en un celular.

## Estructura del proyecto

```
meditrack/
├── app/
│   ├── _layout.tsx                 # Layout raíz (PaperProvider, StatusBar)
│   ├── navigation/
│   │   ├── DrawerNavigator.tsx     # Menú lateral
│   │   ├── TabNavigator.tsx        # Pestañas Prácticas y Perfil
│   │   └── HomeStack.tsx           # Pila de búsqueda, listado, alta y detalle
│   ├── screens/
│   │   ├── SecretarioScreen.tsx    # Nombre del secretario
│   │   ├── BuscarPacienteScreen.tsx # Lista de pacientes y filtro por DNI
│   │   ├── HomeScreen.tsx          # Listado de prácticas
│   │   ├── DetailsScreen.tsx       # Detalle de práctica médica
│   │   ├── AgregarPracticaScreen.tsx # Formulario de alta
│   │   ├── ProfileScreen.tsx       # Perfil del secretario y cierre de sesión
│   │   └── AcercaScreen.tsx        # Pantalla del menú lateral
│   ├── components/
│   │   ├── ScreenWrapper.tsx       # Wrapper común de pantalla
│   │   ├── PacienteDniCard.tsx     # Datos del paciente
│   │   └── PracticaCard.tsx        # Tarjeta de práctica
│   ├── constants/
│   │   └── theme.ts                # Paleta y tema de Paper
│   ├── context/
│   │   └── ThemeContext.tsx        # Modo claro / oscuro
│   ├── hooks/
│   │   ├── usePacientes.ts         # Lista de pacientes en Firestore
│   │   ├── usePracticas.ts         # Prácticas en tiempo real
│   │   ├── useCamara.ts            # Permiso, captura y copia de la foto
│   │   ├── useStoredState.ts       # AsyncStorage
│   │   └── seedFirestore.ts        # Copia inicial desde db.json
│   ├── types/
│   │   └── navigation.ts           # Tipos de navegación y modelos
│   └── styles/
│       └── sharedStyles.ts         # Estilos compartidos y paleta de colores
├── config/
│   └── firebase.ts                 # Conexión a Firestore
├── server/
│   └── db.json                     # Datos de ejemplo para la primera carga
├── eas.json                        # Perfil de build APK
├── assets/
│   └── images/
├── app.json
├── package.json
└── tsconfig.json
```

## Trabajo futuro

- Editar y borrar una práctica en Firestore.
- Subir la foto a Firebase Storage. Hoy la ruta queda en el celular.
- Animaciones de entrada en el listado y al presionar una tarjeta.
- Tests con Jest.
- Publicar el APK en Play Store.

## Modelo de datos

En Firestore hay dos colecciones: `pacientes` y `practicas`. Los tipos están en `app/types/navigation.ts`.

```typescript
type Paciente = {
  id: number;
  nombre: string;
  dni: string;
  obraSocial: string;
};

interface PracticaMedica {
  id: number;
  pacienteId: number;
  fecha: string;
  medico: string;
  especialidad: string;
  practica: string;
  diagnostico: string;
  estado: 'pendiente' | 'completada' | 'en_progreso';
  foto?: string;
}
```

`foto` es opcional. Si la práctica no tiene documentación, el campo no está.
