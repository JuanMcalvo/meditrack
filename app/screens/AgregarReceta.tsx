import { View, Text, Alert } from 'react-native'
import React, { useState } from 'react'
import { Button } from 'react-native-paper'
import { TextInput } from 'react-native-paper'
import sharedStyles from '../styles/sharedStyles'
import { NuevaReceta } from '../types/navigation'
// TODO: Agregar validaciones para los campos
// TODO: poner tipos en types.ts




const AgregarReceta = () => {
  const [receta, setReceta] = useState<NuevaReceta>({
    nombre_comercial: '',
    monodroga: '',
    cantidad: 0,
    dosis: 0,
    frecuencia: 0
  })
  const [recetas, setRecetas] = useState<NuevaReceta[]>([])
  const handleAgregarReceta = (receta: NuevaReceta) => {
    console.log(receta)
    setRecetas([...recetas, receta])

  }
  return (
    <View>
      <Text>nombre_comercial</Text>
      <TextInput
        label="nombre_comercial"
        value={receta.nombre_comercial}
        onChangeText={(text) => setReceta({ ...receta, nombre_comercial: text })}
      />
      <Text>monodroga</Text>
      <TextInput
        label="monodroga"
        value={receta.monodroga}
        onChangeText={(text) => setReceta({ ...receta, monodroga: text })}
      />
      <Text>cantidad</Text>
      <TextInput
        label="cantidad"
        value={receta.cantidad.toString()}
        onChangeText={(text) => setReceta({
          ...receta, cantidad: Number(text)
        })}
      />
      <Text>dosis</Text>
      <TextInput
        label="dosis"
        keyboardType="numeric"
        value={receta.dosis.toString()}
        onChangeText={(text) => setReceta({ ...receta, dosis: Number(text) })}
      />

      <Text>frecuencia</Text>
      <TextInput
        label="frecuencia en horas"
        keyboardType="numeric"
        value={receta.frecuencia.toString()}
        onChangeText={(text) => setReceta({ ...receta, frecuencia: Number(text) })}
      />
      <Button
        mode="contained"
        style={sharedStyles.button}
        onPress={() => {
          handleAgregarReceta({ ...receta })
          Alert.alert('Receta agregada correctamente')
          setReceta({
            nombre_comercial: '',
            monodroga: '',
            cantidad: 0,
            dosis: 0,
            frecuencia: 0
          })
        }}
      >
        Recetar
      </Button>
    </View>
  )
}

export default AgregarReceta