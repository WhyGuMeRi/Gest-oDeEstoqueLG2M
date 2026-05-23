/* Estilizacao Tela Ferramentas */

import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';

export const styles = StyleSheet.create({

  // ==== Estrutura Geral da Tela ====
  container: {
    flex: 1,
    padding: 20,
  },

  titulo: {
    color: colors.white,
    fontSize: 30,
    fontWeight: 'bold',
    marginBottom: 25,
    textAlign: 'center',
  },

  // ==== Campos de Entrada (Inputs) ====
  input: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 14,
    marginBottom: 15,
    fontSize: 16,
  },

  // ==== Botão Adicionar ====
  botaoAdicionar: {
    backgroundColor: colors.primary,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 25,
  },

  textoBotao: {
    color: colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },

  // ==== Card do Item do Estoque ====
  card: {
    backgroundColor: '#181818',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#2b2b2b',
  },

  nomeItem: {
    color: colors.white,
    fontSize: 20,
    fontWeight: 'bold',
  },

  quantidade: {
    color: colors.gray,
    marginTop: 5,
    marginBottom: 15,
    fontSize: 16,
  },

  // ==== Botões de Ação ( + / - / X) ====
  linhaBotoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  botaoAcao: {
    backgroundColor: colors.primary,
    width: 55,
    height: 45,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },

  textoAcao: {
    color: colors.white,
    fontSize: 22,
    fontWeight: 'bold',
  },

  // ==== Navegação ====
  voltar: {
    marginTop: 15,
    alignItems: 'center',
  },

  textoVoltar: {
    color: colors.gray,
    fontSize: 16,
  },

  // ==== Alertas do Estoque ====
  alertaBaixo: {
    color: colors.danger,
    fontWeight: 'bold',
    marginBottom: 12,
    marginLeft: 8,
  },

  alertaAlto: {
    color: colors.success,
    fontWeight: 'bold',
    marginBottom: 12,
    marginLeft: 8,
  },
});