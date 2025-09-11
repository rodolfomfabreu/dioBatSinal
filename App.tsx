import {
  useState,
  useEffect
} from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button, TextInput } from 'react-native';
import batLogo from './assets/bat.png';

export default function App() {
  const [batSinal, setBatSinal] = useState(false);

  return (
    <View style={styles.container}>
      {
        batSinal ? (
          <View style={styles.formContainer}>
            <View style={styles.imgContainer}>
              <Image
                source={batLogo}
                style={{width: 50, height: 50}}
              />
            </View>
            <View style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder='Nome Completo'
              />
              <TextInput
                style={styles.input}
                placeholder='Telefone'
                keyboardType='phone-pad'
              />
              <TextInput
                style={styles.inputArea}
                placeholder='Localização'
                multiline={true}
              />
              <TextInput
                style={styles.inputArea}
                placeholder='Observação'
                multiline={true}
              />
              <Button 
                onPress={() => setBatSinal(true)}
                title={"Enviar"}
                color={"#333"}
              />
            </View>
          </View>
        ) : (
          <View>
            <Image
              source={batLogo}
            />
            <Button 
              onPress={() => setBatSinal(true)}
              title={"Activate Bat Sinal"}
              color={"#333"}
            />
          </View>
        )
      }
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  input: {
    marginBottom: 10,
    padding: 10,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#333',
  },
  inputArea: {
    marginBottom: 10,
    padding: 10,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: '#333',
    height: 150
  },
  formContainer: {
    flex: 1,
    width: '80%',
    marginTop: 30,
    justifyContent: 'flex-start',
    alignItems: 'flex-start'
  },
  imgContainer: {
    marginBottom: 10
  },
  inputContainer: {
    flex: 1,
    alignSelf: 'stretch'
  }
});
