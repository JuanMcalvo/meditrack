import React from 'react';
import { Text } from 'react-native-paper';
import ScreenWrapper from '../components/ScreenWrapper';
import { useTheme } from '../context/ThemeContext';

function AcercaScreen() {
  const { colors } = useTheme();

  return (
    <ScreenWrapper title="Acerca de MediTrack" withScroll>
      <Text style={{ color: colors.text, marginBottom: 12 }}>
        MediTrack sigue las prácticas de un paciente. El nombre del secretario y el modo claro u oscuro quedan guardados en el celular. Los pacientes y las prácticas viven en Firestore.
      </Text>
      <Text style={{ color: colors.textSecondary }}>
        El menú lateral abre esta pantalla. Las pestañas de abajo cambian entre prácticas y perfil. Dentro de prácticas, la pila pide el secretario, muestra los pacientes, y sigue con el listado, el alta y el detalle.
      </Text>
    </ScreenWrapper>
  );
}

export default AcercaScreen;
