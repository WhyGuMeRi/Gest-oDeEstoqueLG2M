// Tela Inicial do Projeto

/*Importa funcoes do react e de pasta de cores do sistema, via ./styles; e, funcoes especificas como:
LinearGradient, importando da própria biblioteca expo, onde permite criar
fundos que criam o efeito de uma cor até a outra, vulgo degradê ou mesmo, gradiente.*/

import { Text, TouchableOpacity, Image } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { styles } from './styles';
import logo from '../../assets/logoLG2M.png';

export default function Home({ navigation }: any) {
  return (
    <LinearGradient
    colors={[
      '#8B0C12',
      '#020202'
    ]}
    style={styles.container}
    >
      <Image
        source={logo}
        style={styles.logo}
        resizeMode="contain"

      />

      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('Menu')}
        >
          <Text style={styles.textoBotao}>
            Entrar
          </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}