import { useCallback, useEffect, useRef, useState } from 'react';
import { Alert, AppState, Linking } from 'react-native';
import { CameraType, CameraView, useCameraPermissions } from 'expo-camera';
import * as FileSystem from 'expo-file-system';

const useCamara = () => {
  const [permission, requestPermission, getPermission] = useCameraPermissions();

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active') {
        getPermission();
      }
    });

    return () => subscription.remove();
  }, [getPermission]);
  const cameraRef = useRef<CameraView>(null);
  const [fotoUri, setFotoUri] = useState<string | null>(null);
  const [facing, setFacing] = useState<CameraType>('back');
  const [camaraAbierta, setCamaraAbierta] = useState(false);

  const abrirCamara = useCallback(async () => {
    if (!permission?.granted) {
      const resultado = await requestPermission();

      if (!resultado.granted) {
        return;
      }
    }

    setCamaraAbierta(true);
  }, [permission, requestPermission]);

  const cerrarCamara = useCallback(() => {
    setCamaraAbierta(false);
  }, []);

  const tomarFoto = useCallback(async () => {
    if (!cameraRef.current) {
      return;
    }

    try {
      const result = await cameraRef.current.takePictureAsync({ quality: 0.8 });

      if (result?.uri) {
        const carpeta = `${FileSystem.documentDirectory}fotos`;
        await FileSystem.makeDirectoryAsync(carpeta, { intermediates: true });
        const destino = `${carpeta}/practica-${Date.now()}.jpg`;
        await FileSystem.copyAsync({ from: result.uri, to: destino });
        setFotoUri(destino);
        setCamaraAbierta(false);
      }
    } catch {
      Alert.alert('Error', 'No se pudo tomar la foto');
    }
  }, []);

  const quitarFoto = useCallback(() => {
    setFotoUri(null);
  }, []);

  const toggleFacing = useCallback(() => {
    setFacing((actual) => (actual === 'back' ? 'front' : 'back'));
  }, []);

  const abrirAjustes = useCallback(() => {
    Linking.openSettings();
  }, []);

  return {
    permission,
    requestPermission,
    cameraRef,
    fotoUri,
    facing,
    camaraAbierta,
    abrirCamara,
    cerrarCamara,
    tomarFoto,
    quitarFoto,
    toggleFacing,
    abrirAjustes,
  };
};

export default useCamara;
