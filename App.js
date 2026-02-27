import React, { useState } from 'react'; // Fixed import
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';

export default function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => setContador(contador + 1);
  const decrementar = () => setContador(contador - 1);
  const resetar  = () => setContador(contador - contador)

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Contador Digital</Text>
      
      <Text style={styles.numero}>{contador}</Text>

      <View style={styles.linhaDeBotoes}>
        <TouchableOpacity style={styles.botaoMenos} onPress={decrementar}>
          <Text style={styles.textoBotao}>-</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoMais} onPress={incrementar}>
          <Text style={styles.textoBotao}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botaoReset} onPress={resetar}>
          <Text style={styles.textoReset}></Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#cdb4e9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  numero: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#020202',
    marginBottom: 40,
  },
  linhaDeBotoes: {
    flexDirection: 'row',
    gap: 20, // Modern way to space elements
  },
  botaoMais: {
    backgroundColor: '#957deb',
    padding: 20,
    borderRadius: 10,
    minWidth: 80,
    alignItems: 'center',
  },
  botaoMenos: {
    backgroundColor: '#957deb',
    padding: 20,
    borderRadius: 10,
    minWidth: 80,
    alignItems: 'center',
  },
  textoBotao: {
    color: 'white',
    fontSize: 30,
    fontWeight: 'bold',
  },

  textoReset: {
    backgroundColor: '#957deb',
    padding: 25,
    borderRadius: 10,
    minWidth: 80,
    height:80,
    alignItems: 'center',
  }

});
