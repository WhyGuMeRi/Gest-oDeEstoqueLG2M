// Estilização Tela Inicial do Projeto

import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';

export const styles = StyleSheet.create({

  // ==== Estrutura Geral da Tela
  container: {
    flex: 1,
    backgroundColor: colors.black,
    justifyContent: 'center',
    alignItems: 'center',
  },

  titulo: {
    color: colors.white,
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 30,
  },

  // Botão Entrar para Home/Direcionamento de Estoque
  botao: {
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 12,
    width: 240,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset:{
        width: 0,
        height: 3,
    },
    shadowOpacity: 0.4,
    shadowRadius: 4,
    elevation: 5,
  },

  textoBotao: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },

  // ==== Dimensões da Imagem/Logo ====
  logo: {
    width: 480,
    height: 260,
    marginBottom: 25,
  },

});