/* Estilização Tela Menu/Direcionamento entre áreas do Estoque */

import { StyleSheet } from 'react-native';
import { colors } from '../../styles/colors';

export const styles = StyleSheet.create({

    // ==== Estrutura Geral da Tela
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },

    logo: {
        width: 260,
        height: 140,
        marginBottom: 40,
    },

    // ==== Botões de Ação (Avançar / Voltar Página) ====
    botao: {
        backgroundColor: colors.primary,
        width: 240,
        paddingVertical: 16,
        borderRadius: 12,
        alignItems: 'center',
        marginBottom: 20,

        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 5,
    },

    textoBotao: {
        color: colors.white,
        fontSize: 18,
        fontWeight: 'bold',
    },

    botaoVoltar: {
        marginTop: 20,
    },

    textoVoltar: {
        color: colors.gray,
        fontSize: 16,
    },

})