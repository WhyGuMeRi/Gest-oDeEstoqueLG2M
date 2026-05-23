// Tela de Menu/Direcionamento para uma das variações do Estoque, seja EPI's ou Ferramentas.

/*Importa funcoes do react e de pasta de cores do sistema, via /styles/colors e a de logo da empresa via /assets/logoLG2M.png; 
e, funcoes especificas como: LinearGradient, sendo da própria biblioteca expo, onde permite criar
fundos que criam o efeito de uma cor até a outra, vulgo degradê ou mesmo, gradiente.*/

import { Image, Text, TouchableOpacity } from 'react-native'; 
import { LinearGradient } from 'expo-linear-gradient'; 
import {styles} from './styles';
import {colors} from '../../styles/colors'; 
import logo from '../../assets/logoLG2M.png'; 

export default function Menu({ navigation } :any) {
  return (
    <LinearGradient
      colors={[
        colors.primaryDark,
        colors.black
      ]}
      style={styles.container}
    >

      <Image
        source={logo}
        style={styles.logo}
        resizeMode="contain"
      />
      
      <TouchableOpacity /* Navegações/Direcionamentos do Aplicativo, seja para Tela Ferramentas/EPIs ou Voltar página. */
        style={styles.botao}
        onPress={() => navigation.navigate('Ferramentas')}
      >
        <Text style={styles.textoBotao}>
          Ferramentas
        </Text>
      </TouchableOpacity>


      <TouchableOpacity
        style={styles.botao}
        onPress={() => navigation.navigate('EPIs')}
      >
        <Text style={styles.textoBotao}>
          EPIs
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.botaoVoltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoVoltar}>
          ← Voltar
        </Text>
      </TouchableOpacity>

    </LinearGradient>
  );
}