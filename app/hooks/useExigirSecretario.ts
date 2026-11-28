import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useSecretario } from '../context/SecretarioContext';
import { HomeStackParamList } from '../types/navigation';

export function useExigirSecretario() {
  const { nombre, isReady } = useSecretario();
  const navigation = useNavigation<NativeStackNavigationProp<HomeStackParamList>>();

  useEffect(() => {
    if (!isReady || nombre.trim()) return;

    navigation.reset({
      index: 0,
      routes: [{ name: 'Secretario' }],
    });
  }, [nombre, isReady, navigation]);
}
