import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Button, Text, TextInput } from 'react-native-paper';
import ScreenWrapper from '../components/ScreenWrapper';
import { useSecretario } from '../context/SecretarioContext';
import { useTheme } from '../context/ThemeContext';
import sharedStyles, { SPACING } from '../styles/sharedStyles';
import { SecretarioScreenProps } from '../types/navigation';

function SecretarioScreen({ navigation }: SecretarioScreenProps) {
  const { theme, colors, toggleTheme } = useTheme();
  const { setNombre } = useSecretario();
  const [borrador, setBorrador] = useState('');

  const confirmar = () => {
    const nombre = borrador.trim();
    if (!nombre) return;

    setNombre(nombre);
    navigation.replace('BuscarPaciente');
  };

  return (
    <ScreenWrapper title="MediTrack">
      <View style={styles.themeRow}>
        <Button compact textColor={colors.text} onPress={toggleTheme}>
          {theme === 'light' ? '🌙' : '☀️'}
        </Button>
      </View>

      <Text style={[styles.welcomeText, { color: colors.text }]}>Buen día, secretari@</Text>
      <Text style={[styles.help, { color: colors.textSecondary }]}>¿Cómo te llamás?</Text>
      <TextInput
        label="Tu nombre"
        value={borrador}
        onChangeText={setBorrador}
        mode="outlined"
        style={[sharedStyles.input, { backgroundColor: colors.inputBackground }]}
        textColor={colors.inputText}
        outlineColor={colors.inputBorder}
        activeOutlineColor={colors.primary}
        autoCapitalize="words"
      />
      <Button
        mode="contained"
        onPress={confirmar}
        disabled={!borrador.trim()}
        style={sharedStyles.button}
        buttonColor={colors.primary}
        textColor={colors.onPrimary}
      >
        Continuar
      </Button>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  themeRow: {
    alignItems: 'flex-end',
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: SPACING,
  },
  help: {
    textAlign: 'center',
    marginBottom: SPACING * 2,
  },
});

export default SecretarioScreen;
