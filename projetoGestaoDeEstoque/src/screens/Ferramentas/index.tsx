/* Tela de Gerenciamento de Ferramentas com operações CRUD (Adicionar, Editar Quantidade e Remover), utilizando AsyncStorage 
para persistência local dos dados.*/

/* Importando funcoes do react e de pasta de cores do sistema, via /styles/colors; e, funcoes especificas como:
AsyncStorage onde o banco de dados é armazenado localmente no dispositivo; e funções como: SafeAreaView uma importada do react 
onde ela entende as dimensões do dispositivo e respeita áreas como botões de voltar e ir para menu do celular, 
criando espaçamentos pensando nisso; e LinearGradient, importando da própria biblioteca expo, onde permite criar
fundos que criam o efeito de uma cor até a outra, vulgo degradê ou mesmo, gradiente.*/
import { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {styles} from './styles';
import {colors} from '../../styles/colors';



export default function Ferramentas({ navigation }: any) {

  const [nome, setNome] = useState('');
  const [quantidade, setQuantidade] = useState('');

  const [ferramentas, setFerramentas] = useState([
    {
      id: 1,
      nome: 'Martelo',
      quantidade: 10,
    },
  ]);

  /* Funções CRUD */

  /* Adiciona Item ao Estoque */
  function adicionarFerramentas() {

    if(nome === '' || quantidade === '') {
      return;
    }

    const novaFerramenta = {
      id: Date.now(),
      nome: nome,
      quantidade: Number(quantidade),
    };

    const novaLista = [...ferramentas, novaFerramenta];
    setFerramentas(novaLista);
    salvarDados(novaLista);

    setNome('');
    setQuantidade('');
  }

  /* Remove Item do Estoque */
  function removerFerramenta(id: number) {

    const novaLista = ferramentas.filter(
      item => item.id !== id
    );

    setFerramentas(novaLista);
    salvarDados(novaLista);
  }

  /* Aumentar Quantidade */
  function aumentarQuantidade(id: number) {

  const novaLista = ferramentas.map(item => {

      if(item.id === id) {

        return {
          ...item,
          quantidade: item.quantidade + 1
        };

      }

      return item;

    });

    setFerramentas(novaLista);
    salvarDados(novaLista);
  }

  /* Aumenta e Diminui a Quantidade = Atualiza a quantidade de itens no estoque. */

  /* Diminui a Quantidade */
  function diminuirQuantidade(id: number) {

    const novaLista = ferramentas.map(item => {

      if(item.id === id) {

          if(item.quantidade <= 0) {
            return item;
          }

        return {
          ...item,
          quantidade: item.quantidade - 1
        };

      }

      return item;

    });

    setFerramentas(novaLista);
    salvarDados(novaLista);
  }

    useEffect(() => {
    carregarDados();
  }, []);
  
  /* Salva Dados Localmente */
  async function salvarDados(lista: any) {
    await AsyncStorage.setItem(
      '@ferramentas',
      JSON.stringify(lista)
    );
  }

  /* Carrega Dados Salvos Localmente */
  async function carregarDados() {
  const dados = await AsyncStorage.getItem('@ferramentas');
    if(dados) {

      setFerramentas(JSON.parse(dados));

    }
  }

  /* Fim Funções CRUD */

  return (
    <SafeAreaView style={{flex:1}}>
    <LinearGradient /* Função cria gradiente visual da cor x até a cor y. */
      colors={[
        colors.primaryDark,
        colors.black
      ]}
      style={styles.container}
    >
      <Text style={styles.titulo}>
        Ferramentas
      </Text>

      <TextInput
        placeholder='Nome da Ferramenta'
        placeholderTextColor="#666"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder='Quantidade'
        placeholderTextColor="#666"
        value={quantidade}
        onChangeText={setQuantidade}
        keyboardType='numeric'
        style={styles.input}
      />

      <TouchableOpacity
        style={styles.botaoAdicionar}
        onPress={adicionarFerramentas}
      >
        <Text style={styles.textoBotao}>
          Adicionar
        </Text>
      </TouchableOpacity>

      <FlatList
        data={ferramentas}
        keyExtractor = {(item) => item.id.toString()}
        renderItem={({ item }) => (

          <View style={styles.card}>
            <Text style={styles.nomeItem}>
              {item.nome}
            </Text>

            <Text style={styles.quantidade}>
              Quantidade: {item.quantidade}
              
              {item.quantidade <= 5 && ( /* Função exibe alerta visual conforme nível do estoque, se baixo = vermelho; se alto = verde. */
                <Text style={styles.alertaBaixo}>
                  ⚠ Estoque Baixo
                </Text>
              )}

              {item.quantidade >= 10 && (
                <Text style={styles.alertaAlto}>
                  ✔ Estoque Alto
                </Text>
              )}
            </Text>


            <View style={styles.linhaBotoes}>
              <TouchableOpacity
                style={styles.botaoAcao}
                onPress={() => aumentarQuantidade(item.id)}
              >
                <Text style={styles.textoAcao}>
                  +
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botaoAcao}
                onPress={() => diminuirQuantidade(item.id)}
              >
                <Text style={styles.textoAcao}>
                  -
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.botaoAcao}
                onPress={() => removerFerramenta(item.id)}
              >
                <Text style={styles.textoAcao}>
                  X
                </Text>    
              </TouchableOpacity>

            </View>

          </View>

        )}
      />

      <TouchableOpacity /* Funcionamento do Botão Voltar para página anterior. */
        style={styles.voltar}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.textoVoltar}>
          ← Voltar
        </Text>
      </TouchableOpacity>

    </LinearGradient>
    </SafeAreaView>
  );
}